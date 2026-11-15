import type { Metadata } from "next";
import { DM_Sans, Roboto } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ),
  title: {
    template: "%s | Pagina",
    default: "Pagina — Contractor Time Tracking & Invoicing Engine",
  },
  description:
    "Precision time-to-invoice engine for software contractors. Zero bloat, 5-second time logging, and immutable PDF invoices.",
  icons: {
    icon: "/images/square_logo.svg",
  },
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${dmSans.variable} ${roboto.variable} bg-background text-foreground selection:bg-utils-scent-orange selection:text-foreground min-h-dvh antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
