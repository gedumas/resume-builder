import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WorkingWith — Share how you work",
  description:
    "A structured working-style profile you can share with new teams, managers, and interviewers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
