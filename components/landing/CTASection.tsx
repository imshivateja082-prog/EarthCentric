"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Store } from "lucide-react";

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding" style={{ background: "#F8F9FA" }}>
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{
            background: "linear-gradient(135deg, #0F5D3E 0%, #1a7a52 50%, #073d29 100%)",
            borderRadius: 32,
            padding: "80px 64px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
          className="cta-container"
        >
          {/* Background elements */}
          <div style={{ position: "absolute", top: -60, right: -60, width: 250, height: 250, borderRadius: "50%", background: "rgba(111,207,151,0.15)" }} />
          <div style={{ position: "absolute", bottom: -40, left: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(34,197,94,0.1)" }} />
          <div style={{ position: "absolute", top: "50%", left: "10%", transform: "translateY(-50%)", fontSize: 80, opacity: 0.08 }}>🌍</div>
          <div style={{ position: "absolute", top: "50%", right: "10%", transform: "translateY(-50%)", fontSize: 80, opacity: 0.08 }}>🌿</div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ position: "relative", zIndex: 1 }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(111,207,151,0.2)",
                border: "1px solid rgba(111,207,151,0.4)",
                color: "#6FCF97",
                padding: "8px 20px",
                borderRadius: 50,
                fontSize: 13,
                fontWeight: 600,
                marginBottom: 24,
              }}
            >
              🚀 Join the Movement
            </div>

            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 52px)",
                fontWeight: 900,
                color: "white",
                marginBottom: 16,
                lineHeight: 1.15,
              }}
            >
              Join India&apos;s Trusted<br />
              <span style={{ color: "#6FCF97" }}>Sustainable Marketplace</span>
            </h2>

            <p
              style={{
                fontSize: 18,
                color: "rgba(255,255,255,0.75)",
                maxWidth: 560,
                margin: "0 auto 40px",
                lineHeight: 1.7,
              }}
            >
              Whether you&apos;re a conscious buyer or a green brand, EarthCentric is your home. Start your sustainable journey today.
            </p>

            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <Link
                href="/products"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "white",
                  color: "#0F5D3E",
                  padding: "16px 40px",
                  borderRadius: 50,
                  fontWeight: 700,
                  fontSize: 16,
                  textDecoration: "none",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px) scale(1.03)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.3)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.2)"; }}
              >
                Start Shopping <ArrowRight size={18} />
              </Link>
              <Link
                href="/auth/signup?role=seller"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "transparent",
                  color: "white",
                  padding: "14px 38px",
                  borderRadius: 50,
                  fontWeight: 700,
                  fontSize: 16,
                  textDecoration: "none",
                  border: "2px solid rgba(255,255,255,0.5)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.15)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = ""; }}
              >
                <Store size={18} /> Become a Verified Seller
              </Link>
            </div>

            {/* Trust indicators */}
            <div style={{ display: "flex", gap: 32, justifyContent: "center", marginTop: 48, flexWrap: "wrap" }}>
              {["🔒 100% Secure", "🌿 Eco Verified", "⚡ Fast Delivery", "💚 Planet-First"].map((item) => (
                <div key={item} style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, fontWeight: 500 }}>{item}</div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .cta-container {
            padding: 48px 24px !important;
            border-radius: 20px !important;
          }
        }
      `}</style>
    </section>
  );
}
