import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevNest IT — Digital Innovation Studio",
  description: "We craft innovative, scalable, and future-ready IT solutions. Web, Mobile, UI/UX & Cloud — DevNest IT is your partner in digital transformation.",
  keywords: ["DevNest IT", "web development", "mobile apps", "UI/UX design", "cloud solutions", "Bangladesh"],
  openGraph: {
    title: "DevNest IT — Digital Innovation Studio",
    description: "Your trusted partner in digital transformation & custom IT solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-theme="light">
      <body className="antialiased">{children}</body>
    </html>
  );
}
