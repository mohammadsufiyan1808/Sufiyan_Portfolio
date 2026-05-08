import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/providers/smooth-scroll";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio — Creative Developer & Designer",
  description:
    "A premium developer portfolio showcasing innovative projects, creative solutions, and cutting-edge technical expertise.",
  keywords: ["developer", "portfolio", "fullstack", "react", "nextjs", "design"],
  authors: [{ name: "Developer" }],
  openGraph: {
    title: "Portfolio — Creative Developer & Designer",
    description: "A premium developer portfolio showcasing innovative projects.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark antialiased`}>
      <body className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden">
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}
