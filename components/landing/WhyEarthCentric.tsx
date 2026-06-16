"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, Leaf, Lock, Star } from "lucide-react";

const features = [
  {
    icon: <ShieldCheck size={28} />,
    title: "Verified Sellers",
    description: "Every business undergoes a rigorous 6-step verification process including GST, PAN, and certification checks before selling.",
    color: "#0F5D3E",
    bg: "#DFF5E5",
    delay: 0,
  },
  {
    icon: <Leaf size={28} />,
    title: "Sustainable Products",
    description: "Every product listed meets our strict eco-standards. We verify sustainability certifications and environmental impact scores.",
    color: "#22C55E",
    bg: "#DCFCE7",
    delay: 0.1,
  },
  {
    icon: <Lock size={28} />,
    title: "Secure Transactions",
    description: "End-to-end encrypted payments via Razorpay. Your money is fully protected with buyer guarantee and dispute resolution.",
    color: "#0F5D3E",
    bg: "#DFF5E5",
    delay: 0.2,
  },
  {
    icon: <Star size={28} />,
    title: "Transparent Marketplace",
    description: "Honest, verified reviews and ratings. No fake reviews. Full sustainability reports for every seller and product.",
    color: "#F59E0B",
    bg: "#FEF3C7",
    delay: 0.3,
  },
];

export default function WhyEarthCentric() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding" style={{ background: "white" }}>
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <span className="section-tag">💚 Why Us</span>
          <h2 className="section-title">Why Choose EarthCentric?</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            We&apos;re not just another marketplace. We&apos;re a movement towards a greener, more sustainable way of doing business in India.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 24,
          }}
          className="features-grid"
        >
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: feat.delay }}
              className="card"
              style={{ padding: "40px 28px", cursor: "default" }}
            >
              {/* Icon */}
              <div
                style={{
                  width: 64,
                  height: 64,
                  background: feat.bg,
                  borderRadius: 18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: feat.color,
                  marginBottom: 24,
                }}
              >
                {feat.icon}
              </div>

              <h3 style={{ fontSize: 19, fontWeight: 700, color: "#1E293B", marginBottom: 12 }}>
                {feat.title}
              </h3>
              <p style={{ fontSize: 14, color: "#64748B", lineHeight: 1.7 }}>
                {feat.description}
              </p>

              {/* Bottom accent */}
              <div
                style={{
                  marginTop: 24,
                  height: 3,
                  borderRadius: 2,
                  background: `linear-gradient(90deg, ${feat.color}, ${feat.bg})`,
                  width: "40%",
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .features-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 600px) { .features-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
