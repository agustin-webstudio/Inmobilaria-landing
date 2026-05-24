import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aurum Real Estate | Propiedades de Lujo en Argentina",
  description:
    "Propiedades exclusivas y de lujo en Argentina. Penthouses, casas y departamentos premium en las mejores ubicaciones. Asesoramiento personalizado.",
  keywords: "inmobiliaria de lujo, propiedades premium, Argentina, penthouse, Buenos Aires, real estate, bienes raíces",
  openGraph: {
    title: "Aurum Real Estate | Propiedades de Lujo en Argentina",
    description: "Propiedades exclusivas en las mejores ubicaciones de Argentina.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#FAFAF8]">{children}</body>
    </html>
  );
}
