import type { Metadata } from "next";
import "./globals.css";

const siteDescription =
  "Professional, personalized TRT injection programs delivered straight to your door. Prescribed by US-licensed physicians.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://formars.care",
  ),
  title: "MARS | Doctor-Prescribed TRT",
  description: siteDescription,
  openGraph: {
    title: "MARS | Doctor-Prescribed TRT",
    description: siteDescription,
    siteName: "MARS",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "MARS | Doctor-Prescribed TRT",
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
