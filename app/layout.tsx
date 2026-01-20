import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YDS/YÖKDİL Irrelevant Sentence Practice",
  description:
    "Practice irrelevant sentence questions for YDS and YÖKDİL exams with AI-generated questions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
