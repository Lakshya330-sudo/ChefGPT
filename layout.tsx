import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChefGPT",
  description: "AI Powered Indian Recipe Generator",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#FFF8E1] text-[#1F2937] min-h-screen">
        {children}
      </body>
    </html>
  );
}