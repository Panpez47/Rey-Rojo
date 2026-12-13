import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/contexts/CartContext";
import { LangProvider } from "@/contexts/LangContext";

export const metadata: Metadata = {
  title: "Rey Rojo",
  description: "Productos auténticos hechos con chile Yahualica. Directo de la tierra mexicana a tu mesa.",
  icons: { icon: "/logo-rey-rojo-borde-blanco.png", apple: "/logo-rey-rojo-borde-blanco.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bowlby+One+SC&family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <LangProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </LangProvider>
      </body>
    </html>
  );
}
