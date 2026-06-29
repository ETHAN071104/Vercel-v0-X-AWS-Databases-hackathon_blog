import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PACE Case Study",
  description:
    "A premium editorial case study for PACE, an AI-powered classroom quiz platform for teachers and students."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
