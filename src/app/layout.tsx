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
  title: "HTGSRS | High Tech Gaming Software and Research Studio",
  description:
    "HTGSRS is an independent technology initiative founded and developed by Elangova V in Tamil Nadu, India. Planned public launch: 1 January 2027.",
  verification: {
    google: "S_fma7kSMOpD76J_3GQZpFeBvxejyX8--7-ht1EZZ6o",
  },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
