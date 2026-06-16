"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, BarChart2, ShieldAlert, Users, Package, ShoppingBag,
  CreditCard, Leaf, Award, Settings, LogOut, Search, Bell, HelpCircle,
  Menu, X
} from "lucide-react";

interface LinkItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: number;
}

interface GroupItem {
  title: string;
  links: LinkItem[];
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuGroups: GroupItem[] = [
    {
      title: "OVERVIEW",
      links: [
        { label: "Dashboard", href: "/admin", icon: <LayoutDashboard size={17} /> },
        { label: "Analytics", href: "/admin/analytics", icon: <BarChart2 size={17} /> },
      ]
    },
    {
      title: "MANAGEMENT",
      links: [
        { label: "Seller Verification", href: "/admin/sellers", icon: <ShieldAlert size={17} />, badge: 12 },
        { label: "User Management", href: "/admin/users", icon: <Users size={17} /> },
        { label: "Product Approval", href: "/admin/product-approval", icon: <Package size={17} />, badge: 7 },
        { label: "Order Management", href: "/admin/orders", icon: <ShoppingBag size={17} /> },
        { label: "Payments", href: "/admin/payments", icon: <CreditCard size={17} />, badge: 5 },
      ]
    },
    {
      title: "SUSTAINABILITY",
      links: [
        { label: "Impact Analytics", href: "/admin/impact", icon: <Leaf size={17} /> },
        { label: "Certifications", href: "/admin/certifications", icon: <Award size={17} /> },
      ]
    },
    {
      title: "SYSTEM",
      links: [
        { label: "Settings", href: "/admin/settings", icon: <Settings size={17} /> },
      ]
    }
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F8F9FA", fontFamily: "Inter, sans-serif" }}>
      
      {/* Sidebar Overlay Backdrop */}
      <div
        className="admin-sidebar-overlay"
        onClick={() => setIsSidebarOpen(false)}
        style={{ display: "none" }}
      />

      {/* Sidebar Panel */}
      <aside
        className="admin-sidebar"
        style={{
          width: 280,
          background: "linear-gradient(180deg, #073d29 0%, #0F5D3E 100%)",
          color: "white",
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
          boxShadow: "4px 0 20px rgba(7, 61, 41, 0.15)",
        }}
      >
        {/* Brand Logo Header */}
        <div style={{ padding: "28px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 24 }}>🌱</span>
            <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: "0.03em" }}>Earth Centric</span>
          </div>
          {/* Close button for mobile */}
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="admin-sidebar-close"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "none",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <X size={18} color="white" />
          </button>
        </div>

        {/* User Card */}
        <div style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 12, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ width: 44, height: 44, background: "#EAB308", color: "#451A03", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15 }}>
            SA
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Super Admin</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", fontWeight: 700, letterSpacing: "0.05em", marginTop: 2 }}>ADMINISTRATOR</div>
          </div>
        </div>

        {/* Navigation Scroll Area */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 16px" }}>
          {menuGroups.map((group) => (
            <div key={group.title} style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", padding: "0 12px 10px", textTransform: "uppercase" }}>
                {group.title}
              </div>
              
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {group.links.map((link) => {
                  const isActive = pathname === link.href || (link.href !== "/admin" && pathname?.startsWith(link.href));
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setIsSidebarOpen(false)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "10px 14px",
                        borderRadius: 10,
                        color: isActive ? "white" : "rgba(255,255,255,0.85)",
                        background: isActive ? "rgba(255,255,255,0.08)" : "transparent",
                        textDecoration: "none",
                        fontSize: 13,
                        fontWeight: isActive ? 700 : 500,
                        transition: "all 0.2s ease",
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) e.currentTarget.style.background = "transparent";
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ opacity: isActive ? 1 : 0.7, display: "flex", alignItems: "center" }}>{link.icon}</span>
                        <span>{link.label}</span>
                      </div>
                      {link.badge && (
                        <span style={{ minWidth: 20, height: 20, borderRadius: 10, background: "#EAB308", color: "#451A03", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, padding: "0 6px" }}>
                          {link.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Logout bottom */}
        <div style={{ padding: 16, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <Link
            href="/auth/login"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 14px",
              borderRadius: 10,
              color: "#EF4444",
              textDecoration: "none",
              fontSize: 13,
              fontWeight: 600,
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(239, 68, 68, 0.08)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >
            <LogOut size={17} />
            <span>Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Container Area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        
        {/* Top Header Bar */}
        <header
          className="admin-main-header"
          style={{
            height: 72,
            background: "white",
            borderBottom: "1px solid #E2E8F0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 32px",
            zIndex: 99,
          }}
        >
          {/* Header Left Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Hamburger menu button for mobile */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="admin-menu-toggle"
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
              <Menu size={22} color="#0F5D3E" />
            </button>

            {/* Global Search */}
            <div className="admin-search-container" style={{ position: "relative", width: 320 }}>
              <Search size={18} color="#94A3B8" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search anything..."
                style={{
                  width: "100%",
                  padding: "10px 16px 10px 42px",
                  border: "1px solid #E2E8F0",
                  borderRadius: 50,
                  fontSize: 13,
                  background: "#F8F9FA",
                  outline: "none",
                  transition: "all 0.2s ease",
                }}
                onFocus={(e) => { e.target.style.borderColor = "#0F5D3E"; e.target.style.background = "white"; }}
                onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; e.target.style.background = "#F8F9FA"; }}
              />
            </div>
          </div>

          {/* Header Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            
            {/* Notifications */}
            <button style={{ background: "none", border: "none", cursor: "pointer", position: "relative", padding: 6, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }} onMouseEnter={(e) => e.currentTarget.style.background = "#F1F5F9"} onMouseLeave={(e) => e.currentTarget.style.background = "none"}>
              <Bell size={19} color="#64748B" />
              <span style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, background: "#EF4444", borderRadius: "50%" }} />
            </button>

            {/* Help */}
            <button style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }} onMouseEnter={(e) => e.currentTarget.style.background = "#F1F5F9"} onMouseLeave={(e) => e.currentTarget.style.background = "none"}>
              <HelpCircle size={19} color="#64748B" />
            </button>

            {/* User Profile Info */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, borderLeft: "1px solid #E2E8F0", paddingLeft: 20 }}>
              <div style={{ width: 36, height: 36, background: "#0F5D3E", color: "white", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13 }}>
                SA
              </div>
              <span className="admin-profile-details" style={{ fontSize: 13, fontWeight: 600, color: "#475569" }}>Super Admin</span>
            </div>

          </div>
        </header>

        {/* Content Wrapper */}
        <main className="admin-content-wrapper" style={{ flex: 1, overflowY: "auto", padding: "32px 40px" }}>
          {children}
        </main>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .admin-menu-toggle {
            display: flex !important;
          }
          .admin-sidebar {
            position: fixed !important;
            top: 0;
            bottom: 0;
            left: ${isSidebarOpen ? "0px" : "-280px"} !important;
            z-index: 1000 !important;
            transition: left 0.3s ease !important;
          }
          .admin-sidebar-overlay {
            position: fixed !important;
            inset: 0;
            background: rgba(0,0,0,0.4) !important;
            z-index: 999 !important;
            display: ${isSidebarOpen ? "block" : "none"} !important;
          }
          .admin-sidebar-close {
            display: flex !important;
          }
          .admin-search-container {
            width: 200px !important;
          }
          .admin-profile-details {
            display: none !important;
          }
          .admin-main-header {
            padding: 0 16px !important;
          }
          .admin-content-wrapper {
            padding: 20px 16px !important;
          }
        }
        @media (max-width: 480px) {
          .admin-search-container {
            width: 140px !important;
          }
        }
      `}</style>
    </div>
  );
}
