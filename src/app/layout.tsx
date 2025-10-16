import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  title: "Portfolio | Web Developer",
  description: "Portfolio web developer profesional",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
        <LanguageProvider>
          <Navbar />
          <main className="min-h-screen px-6 md:px-20 py-10">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
