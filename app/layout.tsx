import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

// Global font used across the entire application
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

// Default / fallback metadata. Each page below overrides `title` and
// `description` with its own unique values, which Next.js merges into
// this template automatically.
export const metadata: Metadata = {
  title: {
    default: "My Learning Journey | Isimbi Emelyne",
    template: "%s | My Learning Journey",
  },
  description:
    "The personal website of Isimbi Emelyne, showcasing her journey learning web development, her goals, and her progress.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
