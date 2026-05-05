import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MCE Navigator — Malnad College of Engineering Campus Map",
  description:
    "Navigate the Malnad College of Engineering (MCE) campus with ease. Search for classrooms, labs, offices, and facilities with step-by-step directions.",
  keywords: [
    "MCE",
    "Malnad College of Engineering",
    "campus map",
    "navigation",
    "Hassan",
    "Karnataka",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1A3C6E" />
      </head>
      <body
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </body>
    </html>
  );
}
