"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Mail, Phone, MapPin, Leaf, Globe, MessageCircle } from "lucide-react";

const footerLinks = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Our Mission", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
  ],
  Products: [
    { label: "Bagasse Meal Trays", href: "/products?cat=bagasse-meal-trays" },
    { label: "Delivery Containers", href: "/products?cat=delivery-containers" },
    { label: "Clamshells", href: "/products?cat=clamshells" },
    { label: "Tableware", href: "/products?cat=tableware" },
    { label: "Paper Products", href: "/products?cat=paper-products" },
  ],
  Support: [
    { label: "Contact Us", href: "/contact" },
    { label: "Bulk Orders", href: "/bulk" },
    { label: "Shipping Policy", href: "/shipping" },
    { label: "Return Policy", href: "/returns" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

const socials = [
  { icon: "𝕏", href: "#", label: "X (Twitter)" },
  { icon: "in", href: "#", label: "LinkedIn" },
  { icon: "📸", href: "#", label: "Instagram" },
  { icon: "▶", href: "#", label: "YouTube" },
  { icon: "💬", href: "#", label: "WhatsApp" },
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/seller")) {
    return null;
  }

  return (
    <footer style={{ background: "#073d29", color: "white", paddingTop: 80, paddingBottom: 40 }}>
      <div className="container-custom">
        {/* Top */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.5fr repeat(4, 1fr)",
            gap: 48,
            paddingBottom: 64,
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div
              style={{
                background: "white",
                borderRadius: 12,
                padding: "10px 20px",
                display: "inline-block",
                marginBottom: 20,
              }}
            >
              <Image
                src="/logo.png"
                alt="EarthCentric"
                width={140}
                height={48}
                style={{ objectFit: "contain", width: "140px", height: "auto" }}
              />
            </div>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 14, lineHeight: 1.8, marginBottom: 24, maxWidth: 260 }}>
              Eco-friendly packaging made from bagasse, paper, and plant-based materials. Innovating for a sustainable tomorrow.
            </p>
            {/* Contact */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { icon: <Mail size={14} />, text: "Arecoind@gmail.com" },
                { icon: <Phone size={14} />, text: "+91 88688 82388" },
                { icon: <Phone size={14} />, text: "+91 63090 91693" },
              ].map(({ icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.65)", fontSize: 13 }}>
                  <span style={{ color: "#6FCF97" }}>{icon}</span>
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 style={{ fontWeight: 700, fontSize: 14, marginBottom: 20, color: "#6FCF97", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                {title}
              </h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      style={{
                        color: "rgba(255,255,255,0.65)",
                        textDecoration: "none",
                        fontSize: 14,
                        transition: "color 0.2s",
                        display: "inline-block",
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div
          style={{
            paddingTop: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,0.5)", fontSize: 13 }}>
            <Leaf size={14} color="#6FCF97" />
            <span>© 2025 Earth Centric. Eco-friendly packaging for a sustainable India 🌍</span>
          </div>

          {/* Socials */}
          <div style={{ display: "flex", gap: 10 }}>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "rgba(255,255,255,0.6)",
                  textDecoration: "none",
                  fontSize: 14,
                  fontWeight: 700,
                  transition: "all 0.2s",
                  background: "transparent",
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
