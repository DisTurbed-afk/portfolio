import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Shardul Khadye | Software Engineer",
  description: "Building systems that scale. Software Engineer specializing in scalable systems, ML pipelines, and real-time services.",
  openGraph: {
    title: "Shardul Khadye | Software Engineer",
    description: "Building systems that scale.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {/* Grain texture overlay */}
        <div className="grain" />
        {children}
      </body>
    </html>
  );
}
