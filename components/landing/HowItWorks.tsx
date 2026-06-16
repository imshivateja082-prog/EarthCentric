"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { UserPlus, Search, ShoppingCart, CreditCard, Package, Store, FileText, CheckCircle, Plus, TrendingUp } from "lucide-react";

const buyerSteps = [
  { icon: <UserPlus size={22} />, title: "Register", desc: "Create your free eco-buyer account in 2 minutes." },
  { icon: <Search size={22} />, title: "Browse Products", desc: "Explore 1L+ verified sustainable products." },
  { icon: <ShoppingCart size={22} />, title: "Add to Cart", desc: "Pick your eco-friendly choices." },
  { icon: <CreditCard size={22} />, title: "Checkout", desc: "Pay securely via UPI, card, or net banking." },
  { icon: <Package size={22} />, title: "Track Order", desc: "Real-time updates until delivery." },
];

const sellerSteps = [
  { icon: <Store size={22} />, title: "Register", desc: "Sign up as a sustainable brand/manufacturer." },
  { icon: <FileText size={22} />, title: "Upload Documents", desc: "Submit GST, PAN, and business registration." },
  { icon: <CheckCircle size={22} />, title: "Get Verified", desc: "Our team reviews your business in 48 hours." },
  { icon: <Plus size={22} />, title: "Add Products", desc: "List your eco-certified products." },
  { icon: <Package size={22} />, title: "Receive Orders", desc: "Start getting orders from eco buyers." },
  { icon: <TrendingUp size={22} />, title: "Grow Business", desc: "Track analytics and scale sustainably." },
];

export default function HowItWorks() {
  const [activeTab, setActiveTab] = useState<"buyer" | "seller">("buyer");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const steps = activeTab === "buyer" ? buyerSteps : sellerSteps;

  return (
    <section className="section-padding" style={{ background: "#F8F9FA" }}>
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 48 }}
        >
          <span className="section-tag">🗺️ Journey</span>
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle" style={{ margin: "0 auto 40px" }}>
            Getting started on EarthCentric is simple and seamless for both buyers and sellers.
          </p>

          {/* Tab Toggle */}
          <div
            style={{
              display: "inline-flex",
              background: "white",
              borderRadius: 50,
              padding: 4,
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            }}
          >
            {(["buyer", "seller"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "10px 32px",
                  borderRadius: 50,
                  border: "none",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: 15,
                  transition: "all 0.3s ease",
                  background: activeTab === tab ? "#0F5D3E" : "transparent",
                  color: activeTab === tab ? "white" : "#64748B",
                }}
              >
                {tab === "buyer" ? "🛒 For Buyers" : "🏪 For Sellers"}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Steps */}
        <div style={{ position: "relative" }}>
          {/* Connector line */}
          <div
            style={{
              position: "absolute",
              top: 32,
              left: "calc(50% - 1px)",
              width: 2,
              height: "calc(100% - 64px)",
              background: "linear-gradient(180deg, #0F5D3E, #6FCF97)",
              borderRadius: 1,
            }}
            className="connector-line"
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 24, position: "relative" }}>
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  flexDirection: i % 2 === 0 ? "row" : "row-reverse",
                  justifyContent: "center",
                }}
                className="step-row"
              >
                {/* Card */}
                <div
                  className="card"
                  style={{
                    padding: "24px 28px",
                    width: "calc(50% - 64px)",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 16,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 12px 40px rgba(15,93,62,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "";
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      background: "linear-gradient(135deg, #0F5D3E, #22C55E)",
                      borderRadius: 14,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      flexShrink: 0,
                    }}
                  >
                    {step.icon}
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700, fontSize: 16, color: "#1E293B", marginBottom: 4 }}>{step.title}</h4>
                    <p style={{ fontSize: 13, color: "#64748B", lineHeight: 1.6 }}>{step.desc}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div
                  style={{
                    width: 48,
                    height: 48,
                    background: "white",
                    border: "3px solid #0F5D3E",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: 16,
                    color: "#0F5D3E",
                    flexShrink: 0,
                    zIndex: 1,
                    boxShadow: "0 4px 16px rgba(15,93,62,0.2)",
                  }}
                  className="step-number"
                >
                  {i + 1}
                </div>

                {/* Spacer */}
                <div style={{ width: "calc(50% - 64px)" }} className="step-spacer" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .connector-line { display: none !important; }
          .step-row { flex-direction: column !important; align-items: flex-start !important; }
          .step-row .card { width: 100% !important; }
          .step-spacer { display: none !important; }
          .step-number { display: none !important; }
        }
      `}</style>
    </section>
  );
}
