import type { Metadata } from "next";
import { Oswald, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  weight: ["500", "600", "700"],
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kbelectrics.co.uk"),
  title: {
    default: "KB Electrics — Hampshire Electrical & EV Charging Specialists",
    template: "%s | KB Electrics",
  },
  description:
    "Family-run, 18th Edition qualified electricians serving Clanfield, Havant and Waterlooville. EV charger installs, EICR landlord certificates, PAT testing, domestic and commercial electrical work.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable} ${mono.variable}`}>
      <body className="font-sans antialiased bg-black">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
