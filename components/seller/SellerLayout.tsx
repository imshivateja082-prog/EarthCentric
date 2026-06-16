"use client";
import { ReactNode, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard, Package, BarChart2, ShoppingBag, Settings, LogOut,
  CheckCircle, ShieldCheck, Menu, X, Wallet
} from "lucide-react";

const sidebarLinks = [
  { icon: <LayoutDashboard size={19} />, label: "Dashboard", href: "/seller/dashboard" },
  { icon: <Package size={19} />, label: "Products", href: "/seller/products" },
  { icon: <ShoppingBag size={19} />, label: "Orders", href: "/seller/orders" },
  { icon: <BarChart2 size={19} />, label: "Analytics", href: "/seller/analytics" },
  { icon: <ShieldCheck size={19} />, label: "Verification", href: "/seller/verification?status=view" },
  { icon: <Wallet size={19} />, label: "Payments", href: "/seller/payments" },
  { icon: <Settings size={19} />, label: "Settings", href: "/seller/settings" },
];

export default function SellerLayout({ children, activeTab }: { children: ReactNode; activeTab: string }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "#F8F9FA", paddingTop: 72 }}>
      
      {/* Seller Header Bar */}
      <header
        className="seller-main-header"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 72,
          background: "white",
          borderBottom: "1px solid #E2E8F0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 32px",
          zIndex: 999,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Hamburger menu */}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="seller-menu-toggle"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 6,
              borderRadius: "50%",
              display: "none",
              alignItems: "center",
              justifyContent: "center",
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = "#F1F5F9"}
            onMouseLeave={(e) => e.currentTarget.style.background = "none"}
          >
            {isSidebarOpen ? <X size={22} color="#0F5D3E" /> : <Menu size={22} color="#0F5D3E" />}
          </button>
          
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
            <span style={{ fontSize: 20 }}>🌱</span>
            <span style={{ fontWeight: 800, color: "#0F5D3E", fontSize: 16, letterSpacing: "0.02em" }}>Earth Centric Seller</span>
          </Link>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Link href="/products" style={{ fontSize: 13, fontWeight: 600, color: "#64748B", textDecoration: "none" }}>
            View Marketplace
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 8, borderLeft: "1px solid #E2E8F0", paddingLeft: 20 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#DFF5E5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>
              🌿
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#475569" }} className="seller-profile-name">GreenLeaf</span>
          </div>
        </div>
      </header>

      {/* Sidebar Overlay Backdrop */}
      <div
        className="seller-sidebar-overlay"
        onClick={() => setIsSidebarOpen(false)}
        style={{ display: "none" }}
      />

      <div style={{ display: "flex", maxWidth: 1280, margin: "0 auto", padding: "32px 24px", gap: 32 }} className="dashboard-layout">
        {/* Sidebar */}
        <aside style={{ width: 260, flexShrink: 0 }} className="dashboard-sidebar">
          {/* Seller card */}
          <div className="card" style={{ padding: 24, marginBottom: 12, textAlign: "center" }}>
            <div style={{ width: 72, height: 72, background: "linear-gradient(135deg, #DFF5E5, #6FCF97)", borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", fontSize: 32 }}>
              🌿
            </div>
            <div style={{ fontWeight: 700, fontSize: 15, color: "#1E293B" }}>GreenLeaf Organics</div>
            <div style={{ fontSize: 12, color: "#64748B", marginTop: 2 }}>Bangalore, Karnataka</div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "linear-gradient(135deg, #0F5D3E, #22C55E)", color: "white", padding: "4px 12px", borderRadius: 50, fontSize: 11, fontWeight: 700, marginTop: 8 }}>
              <CheckCircle size={11} /> Premium Verified
            </div>
            <div style={{ marginTop: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 11, color: "#64748B" }}>Eco Score</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#0F5D3E" }}>98/100</span>
              </div>
              <div className="score-bar">
                <div className="score-fill" style={{ width: "98%" }} />
              </div>
            </div>
          </div>

          <nav className="card" style={{ padding: 8 }}>
            {sidebarLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsSidebarOpen(false)}
                className={`sidebar-link ${activeTab === link.label ? "active" : ""}`}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
            <Link
              href="/auth/login"
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", width: "100%", borderRadius: 12, border: "none", background: "none", cursor: "pointer", color: "#EF4444", fontWeight: 500, fontSize: 14, marginTop: 8, textDecoration: "none" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#FEF2F2"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "none"; }}
            >
              <LogOut size={19} /> Logout
            </Link>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main style={{ flex: 1, minWidth: 0 }}>
          {children}
        </main>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .seller-menu-toggle {
            display: flex !important;
          }
          .dashboard-sidebar {
            position: fixed !important;
            top: 72px;
            bottom: 0;
            left: ${isSidebarOpen ? "0px" : "-280px"} !important;
            width: 260px !important;
            z-index: 1000 !important;
            transition: left 0.3s ease !important;
            margin-bottom: 0 !important;
            background: #F8F9FA !important;
            padding: 16px !important;
            box-shadow: 4px 0 20px rgba(0,0,0,0.08) !important;
            overflow-y: auto !important;
          }
          .seller-sidebar-overlay {
            position: fixed !important;
            inset: 72px 0 0 0;
            background: rgba(0,0,0,0.4) !important;
            z-index: 999 !important;
            display: ${isSidebarOpen ? "block" : "none"} !important;
          }
          .seller-profile-name {
            display: none !important;
          }
          .dashboard-layout {
            padding: 24px 16px !important;
            flex-direction: column !important;
          }
        }
      `}</style>
    </div>
  );
}
