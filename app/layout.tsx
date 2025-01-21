import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/Header";
import { AOSInit } from "./components/animations/aos";
import { ScrollProvider } from "./context/ScrollContext";
import Footer from "./components/layout/Footer";
import BookButton from "./components/BookButton";
import { Analytics } from "@vercel/analytics/next";

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Gro Shopify | Grow Your Store and Double Conversions",
  description:
    "Transform your Shopify store with Gro Shopify Hydrogen. Enjoy Shopify Plus-level benefits like faster load times, improved user experiences, and higher sales—no coding or upfront costs required.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={kanit.className}>
        <ScrollProvider>
          <AOSInit />
          <Header />
          {children}
          <Analytics />
          <Footer />
          <BookButton />
        </ScrollProvider>
      </body>
    </html>
  );
}
