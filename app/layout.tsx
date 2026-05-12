import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
});

const dmSans = DM_Sans({ 
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "The Capital Guru | Institutional F&O Trading Intelligence",
  description: "Elite trading signals and market intelligence for Indian F&O traders. Not SEBI registered.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${playfair.variable} ${dmSans.variable} font-sans bg-bg-primary text-foreground antialiased`}>
        {children}
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
