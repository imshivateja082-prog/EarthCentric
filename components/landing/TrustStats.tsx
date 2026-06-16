"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 8, suffix: "+", label: "Product Categories", icon: "🍱", color: "#0F5D3E" },
  { value: 100, suffix: "%", label: "Biodegradable Materials", icon: "🌿", color: "#22C55E" },
  { value: 500, suffix: "+", label: "Happy Business Clients", icon: "🏢", color: "#6FCF97" },
  { value: 10000, suffix: "+", label: "Units Delivered", icon: "📦", color: "#0F5D3E" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  const formatted =
    count >= 100000
      ? (count / 100000).toFixed(1) + "L"
      : count >= 1000
      ? (count / 1000).toFixed(0) + "K"
      : count.toString();

  return <span ref={ref}>{formatted}{suffix}</span>;
}

export default function TrustStats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section style={{ background: "#F8F9FA", padding: "80px 0" }}>
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <span className="section-tag">🏆 Why Earth Centric</span>
          <h2 className="section-title">Eco-Friendly Packaging Built for India</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            From restaurants to cloud kitchens, our sustainable packaging solutions protect the planet without compromising on quality or performance.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 24,
          }}
          className="stats-grid"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="card"
              style={{ padding: "40px 32px", textAlign: "center", cursor: "default" }}
            >
              {/* Icon */}
              <div
                style={{
                  width: 72,
                  height: 72,
                  background: `${stat.color}15`,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 32,
                  margin: "0 auto 20px",
                }}
              >
                {stat.icon}
              </div>

              {/* Counter */}
              <div
                style={{
                  fontSize: "clamp(28px, 3vw, 42px)",
                  fontWeight: 900,
                  color: stat.color,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  marginBottom: 8,
                }}
              >
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>

              <div style={{ fontSize: 15, color: "#64748B", fontWeight: 500 }}>{stat.label}</div>

              {/* Decoration line */}
              <div
                style={{
                  width: 48,
                  height: 3,
                  background: `linear-gradient(90deg, ${stat.color}, transparent)`,
                  borderRadius: 2,
                  margin: "16px auto 0",
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .stats-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 480px) { .stats-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
