import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OpenGuild — Learning Community Starter",
  description:
    "Launch a searchable learning catalog and member community without starting from zero.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "OpenGuild — Learning Community Starter",
    description:
      "Program discovery, member profiles, community posts, comparison tools, and a Supabase-ready schema.",
    images: [
      {
        url: "/openguild-social.png",
        width: 1200,
        height: 630,
        alt: "OpenGuild — Turn a niche into a network.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenGuild — Learning Community Starter",
    description:
      "Launch a searchable learning catalog and member community without starting from zero.",
    images: ["/openguild-social.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
