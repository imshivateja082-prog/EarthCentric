"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Lock scroll while splash is showing
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.width = "100%";

    const timer = setTimeout(() => {
      setVisible(false);
      // Unlock scroll after splash exits
      setTimeout(() => {
        document.body.style.overflow = "";
        document.body.style.position = "";
        document.body.style.width = "";
        window.scrollTo(0, 0);
      }, 500);
    }, 1800); // 1.8 seconds total loading time
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeInOut" } }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "linear-gradient(135deg, #073d29 0%, #0F5D3E 50%, #1a7a52 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {/* Subtle radial background glow */}
          <div
            style={{
              position: "absolute",
              width: 900,
              height: 900,
              background: "radial-gradient(circle, rgba(111,207,151,0.12) 0%, transparent 65%)",
              borderRadius: "50%",
              pointerEvents: "none",
            }}
          />

          {/* Main Container */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", zIndex: 10 }}>
            
            {/* Centered logo container */}
            <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              
              {/* Logo card with spring physics popup */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 150,
                  damping: 14,
                  mass: 0.9,
                  delay: 0.1,
                }}
                style={{
                  background: "white",
                  borderRadius: 28,
                  padding: "20px 48px",
                  boxShadow: "0 25px 60px rgba(0, 0, 0, 0.35), 0 0 50px rgba(111, 207, 151, 0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  zIndex: 10,
                  overflow: "hidden",
                  width: 440,
                  height: 156,
                }}
              >
                {/* EarthCentric Logo (rendered underneath) */}
                <Image
                  src="/logo.png"
                  alt="EarthCentric"
                  width={310}
                  height={108}
                  style={{ objectFit: "contain", width: "auto", height: "108px", position: "relative", zIndex: 5 }}
                  priority
                />

                {/* Green Cover Overlay (covers the logo fully initially) */}
                <motion.div
                  initial={{ x: "0%" }}
                  animate={{ x: "105%" }}
                  transition={{
                    delay: 0.6,
                    duration: 0.8,
                    ease: [0.77, 0, 0.175, 1], // satisfying easeInOutQuart curve
                  }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(135deg, #073d29 0%, #27AE60 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 12,
                  }}
                >
                  {/* White Leaf Icon on the cover */}
                  <motion.div
                    initial={{ opacity: 1, scale: 1 }}
                    animate={{ opacity: 0, scale: 0.8 }}
                    transition={{
                      delay: 0.6,
                      duration: 0.35,
                      ease: "easeIn",
                    }}
                  >
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M17 2C17 2 13.5 2.5 10 5.5C6.5 8.5 4.5 13 4 17.5C4 18.5 4.5 19.5 5.5 20C6.5 20.5 7.5 20 8.5 19.5C12.5 17.5 17 13 18.5 9.5C20 6 20 2 20 2C20 2 18.5 2 17 2Z"
                        fill="white"
                      />
                      <path
                        d="M4.5 18.5C8 16 13 11 18.5 3.5"
                        stroke="rgba(255, 255, 255, 0.5)"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </motion.div>
                </motion.div>

                {/* Glowing Sweep Line right behind the wipe */}
                <motion.div
                  initial={{ x: "-110%" }}
                  animate={{ x: "210%" }}
                  transition={{
                    delay: 0.55,
                    duration: 0.9,
                    ease: [0.77, 0, 0.175, 1],
                  }}
                  style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    width: "25px",
                    background: "rgba(255, 255, 255, 0.9)",
                    boxShadow: "0 0 25px rgba(255, 255, 255, 0.8)",
                    transform: "skewX(-20deg)",
                    zIndex: 13,
                  }}
                />
              </motion.div>
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.95 }}
              style={{
                color: "rgba(255,255,255,0.85)",
                fontSize: 16,
                fontWeight: 500,
                marginTop: 32,
                letterSpacing: "0.04em",
                fontFamily: "Inter, sans-serif",
                textAlign: "center",
              }}
            >
              Sustainable Choices for a Better Tomorrow 🌱
            </motion.p>

            {/* Loading symbol below */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 1.15 }}
              style={{
                marginTop: 40,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
              }}
            >
              {/* Spinner */}
              <div style={{ position: "relative", width: 36, height: 36 }}>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    border: "3.5px solid rgba(255, 255, 255, 0.12)",
                  }}
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    border: "3.5px solid transparent",
                    borderTopColor: "#6FCF97",
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: 11,
                  color: "rgba(255, 255, 255, 0.5)",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}
              >
                Loading
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
