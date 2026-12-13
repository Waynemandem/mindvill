import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Mindvill: sell digital products, get paid fast",
    template: "%s · Mindvill",
  },
  description: "Sell ebooks, courses, templates and more to buyers across Africa. Get paid straight to your bank account.",
};

export const viewport: Viewport = {
  themeColor: "#0b7a4b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
