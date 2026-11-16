import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Sans_Thai, Roboto } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: {
    template: "%s | Pagina",
    default: "Pagina — Web Apps, Systems & Digital Platforms",
  },
  description:
    "Software & web engineering studio building custom web applications, booking & operations systems, and digital platforms in Thailand and worldwide.",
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

const ibmPlexThai = IBM_Plex_Sans_Thai({
  variable: "--font-ibm-plex-thai",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="scroll-smooth">
      <body
        className={`${dmSans.variable} ${roboto.variable} ${ibmPlexThai.variable} bg-background text-foreground selection:bg-utils-scent-orange selection:text-foreground min-h-dvh antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
