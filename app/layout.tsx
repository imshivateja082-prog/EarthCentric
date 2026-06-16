import type { Metadata } from "next";
import "./globals.css";
import SplashScreen from "@/components/shared/SplashScreen";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { WishlistProvider } from "@/context/WishlistContext";

export const metadata: Metadata = {
  title: "Earth Centric – Eco-Friendly Packaging Solutions in India",
  description: "Discover eco-friendly packaging made from sugarcane bagasse, paper, and plant-based materials. Biodegradable, compostable, and microwave-safe products by Earth Centric.",
  keywords: "eco-friendly packaging, bagasse meal trays, compostable containers, biodegradable cutlery, sustainable packaging India",
  openGraph: {
    title: "Earth Centric – Innovating for a Sustainable Tomorrow",
    description: "Eco-friendly packaging solutions made from natural, renewable, and biodegradable materials.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <WishlistProvider>
          <SplashScreen />
          <Navbar />
          <main style={{ minHeight: "60vh" }}>{children}</main>
          <Footer />
        </WishlistProvider>
      </body>
    </html>
  );
}

