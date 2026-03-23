import type { Metadata } from "next";
import { Poppins, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

/* Body / UI font */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

/* Display / heading font — matches the Luxhom serif style */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Apex Infrastructure | Building Tomorrow's World",
  description:
    "Premium infrastructure and construction company delivering world-class projects across residential, commercial, and industrial sectors.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${cormorant.variable}`}>
      <body className="min-h-screen antialiased" style={{ background: "#1C1A18", color: "#EDE8DF" }}>
        {children}
      </body>
    </html>
  );
}
