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
  title: "Evans Njoroge | IT Specialist & Software Developer",
  description: "Technical Project Lead specializing in enterprise infrastructure and software development based in Nairobi.",
  openGraph: {
    title: "Evans Njoroge | IT & Software",
    description: "Building secure, scalable infrastructure and applications.",
    url: "https://evans-njoroge-it.github.io/",
    siteName: "Evans Njoroge Portfolio",
    images: [
      {
        url: "/profile.png", // This uses your profile image as the preview card
        width: 800,
        height: 800,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // 'scroll-smooth' makes your Experience/Work links slide rather than jump
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* Corrected No-JS Fallback: Inside the ONLY body tag */}
        <noscript>
          <div className="fixed top-0 left-0 w-full bg-red-50 text-red-900 p-2 text-center text-xs z-[9999] border-b border-red-200">
            Please enable JavaScript for the best experience on this portfolio.
          </div>
        </noscript>
        
        {children}
      </body>
    </html>
  );
}