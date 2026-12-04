import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/content";

const title = "Nisamudheen A | Parking Operations Manager | Dubai UAE";
const description =
  "Professional portfolio of Nisamudheen A, an experienced Parking Operations Manager specializing in smart parking technology, ANPR/AMPR systems, ticketless parking, valet operations, and multi-site parking management in the UAE.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    "Parking Operations Manager Dubai",
    "Parking Management UAE",
    "Assistant Manager Parking Services",
    "Valet Parking Operations",
    "Smart Parking Systems",
    "ANPR Parking Systems",
    "Ticketless Parking",
    "Hospitality Parking Management",
    "Parking Facility Management",
  ],
  authors: [{ name: "Nisamudheen A" }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_AE",
    siteName: "Nisamudheen A",
    images: [{ url: "/images/portrait.jpg", width: 800, height: 800, alt: "Nisamudheen A" }],
  },
  twitter: { card: "summary", title, description, images: ["/images/portrait.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#101C2C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
