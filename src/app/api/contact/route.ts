import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getMongoClient } from "@/lib/mongodb";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

async function sendGmailNotification(params: {
  receiptId: string;
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<boolean> {
  const user = (process.env.GMAIL_USER || "kmmajeee@gmail.com").trim();
  const appPassword = (process.env.GMAIL_APP_PASSWORD || "")
    .replace(/\s+/g, "")
    .trim();
  const to = (process.env.CONTACT_TO_EMAIL || user).trim();

  if (!appPassword) {
    return false;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user,
      pass: appPassword,
    },
  });

  const safeSubject = params.subject || "General Inquiry";

  await transporter.sendMail({
    from: `"Portfolio Contact" <${user}>`,
    to,
    replyTo: params.email,
    subject: `[Portfolio] ${safeSubject} — ${params.name}`,
    text: [
      `New portfolio contact submission (${params.receiptId})`,
      `Name: ${params.name}`,
      `Email: ${params.email}`,
      `Subject: ${safeSubject}`,
      ``,
      `Message:`,
      params.message,
    ].join("\n"),
    html: `
      <div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;background:#071024;color:#f1f5ff;border-radius:16px;overflow:hidden;border:1px solid #1e3a8a;">
        <div style="padding:20px 24px;background:linear-gradient(120deg,#0891b2,#4f46e5);">
          <h2 style="margin:0;font-size:18px;color:#fff;">New Portfolio Message</h2>
          <p style="margin:4px 0 0;font-size:12px;color:#e0f2fe;">Receipt ID: ${escapeHtml(params.receiptId)}</p>
        </div>
        <div style="padding:24px;line-height:1.6;">
          <p style="margin:0 0 8px;"><strong style="color:#38bdf8;">Name:</strong> ${escapeHtml(params.name)}</p>
          <p style="margin:0 0 8px;"><strong style="color:#38bdf8;">Email:</strong> <a href="mailto:${escapeHtml(params.email)}" style="color:#67e8f9;">${escapeHtml(params.email)}</a></p>
          <p style="margin:0 0 16px;"><strong style="color:#38bdf8;">Subject:</strong> ${escapeHtml(safeSubject)}</p>
          <div style="padding:14px 16px;background:#0b1736;border-left:3px solid #22d3ee;border-radius:8px;white-space:pre-wrap;color:#e2e8f0;">${escapeHtml(params.message)}</div>
        </div>
      </div>
    `,
  });

  return true;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const subject = (body.subject ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.length < 10) {
      return NextResponse.json(
        { error: "Please write a message (at least 10 characters)." },
        { status: 400 }
      );
    }

    const receiptId = `MJ-${Date.now().toString(36).toUpperCase()}`;
    const dbName = process.env.MONGODB_DB || "portfolio";
    const collectionName = process.env.MONGODB_COLLECTION || "portfolio";

    // 1. Always save submission to MongoDB Atlas
    const client = await getMongoClient();
    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    await collection.insertOne({
      receiptId,
      name,
      email,
      subject: subject || "General Inquiry",
      message,
      source: "portfolio-contact-form",
      createdAt: new Date(),
    });

    // 2. Send Gmail notification if GMAIL_APP_PASSWORD is configured
    let emailSent = false;
    try {
      emailSent = await sendGmailNotification({
        receiptId,
        name,
        email,
        subject,
        message,
      });
    } catch (mailErr) {
      console.error("[Contact API Gmail Error]", mailErr);
    }

    return NextResponse.json({
      ok: true,
      receiptId,
      emailSent,
      message:
        "Message saved successfully! Thank you for reaching out — Majeeth will get back to you soon.",
    });
  } catch (err) {
    console.error("[Contact API MongoDB Error]", err);
    return NextResponse.json(
      {
        error:
          "Could not save your message right now. Please try emailing directly below.",
      },
      { status: 500 }
    );
  }
}
