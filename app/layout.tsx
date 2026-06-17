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
  title: "Sweet Rose Restaurant",
  description: "Restaurant Menu Manager",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-pink-50">
        <div className="max-w-6xl mx-auto p-8">
          <h1 className="text-5xl font-bold text-center text-pink-700 mb-6">
            Rose Restaurant
          </h1>

          <hr className="border-pink-200 mb-6" />

          {children}

          <footer className="mt-10 text-center text-pink-500">
            Created by Olena Nesterets
          </footer>
        </div>
      </body>
    </html>
  );
}