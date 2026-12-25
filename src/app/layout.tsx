import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "MAJEETH — The Cinematic Developer Universe",
  description:
    "An immersive animated movie-style personal portfolio for Sheik Abdul Majeeth K M — Full Stack Developer, Mobile App Developer, AI & Robotics Enthusiast.",
  keywords: [
    "Sheik Abdul Majeeth",
    "Majeeth",
    "Portfolio",
    "Full Stack Developer",
    "Flutter",
    "AI",
    "Robotics",
    "Three.js",
    "GSAP",
  ],
  openGraph: {
    title: "MAJEETH — The Cinematic Developer Universe",
    description:
      "Explore the interactive cinematic portfolio of Sheik Abdul Majeeth K M.",
    type: "website",
    images: ["/images/developer-hero.jpg"],
  },
  icons: {
    icon: "/images/avatar-icon.png",
    shortcut: "/images/avatar-icon.png",
    apple: "/images/avatar-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#02040a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Playfair+Display:ital,wght@1,600&family=Space+Grotesk:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#02040a] text-[#f1f5ff] antialiased overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
