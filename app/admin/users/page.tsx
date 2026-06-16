import { prisma } from "@/lib/prisma";
import { User, ShoppingBag, Calendar, CheckCircle2, Shield, Store, MapPin } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({
    include: {
      buyer: {
        include: {
          orders: {
            include: {
              items: {
                include: { product: true }
              }
            }
          }
        }
      },
      seller: true,
    },
    orderBy: { createdAt: 'desc' }
  });

  // Calculate some aggregate stats for the header
  const totalUsers = users.length;
  const totalOrders = users.reduce((sum, u) => sum + (u.buyer?.orders?.length || 0), 0);
  const totalRevenue = users.reduce((sum, u) => {
    const userTotal = u.buyer?.orders?.reduce((oSum, o) => oSum + o.total, 0) || 0;
    return sum + userTotal;
  }, 0);

  return (
    <div>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: "#0F172A", marginBottom: 8, display: "flex", alignItems: "center", gap: 12 }}>
        <User size={28} color="#38BDF8" /> User Management
      </h1>
      <p style={{ color: "#64748B", marginBottom: 32 }}>View and manage all registered users and their recent order history.</p>

      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginBottom: 32 }}>
        <div style={{ background: "white", padding: 24, borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
          <div style={{ color: "#64748B", fontSize: 13, fontWeight: 600, textTransform: "uppercase", marginBottom: 8 }}>Total Registered Users</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: "#0F172A" }}>{totalUsers}</div>
        </div>
        <div style={{ background: "white", padding: 24, borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
          <div style={{ color: "#64748B", fontSize: 13, fontWeight: 600, textTransform: "uppercase", marginBottom: 8 }}>Total Orders Booked</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: "#0F172A" }}>{totalOrders}</div>
        </div>
        <div style={{ background: "white", padding: 24, borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
          <div style={{ color: "#64748B", fontSize: 13, fontWeight: 600, textTransform: "uppercase", marginBottom: 8 }}>Total Revenue Generated</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: "#0F172A" }}>₹{totalRevenue.toLocaleString()}</div>
        </div>
      </div>

      <div style={{ background: "white", borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.03)", overflow: "hidden" }}>
        {users.length === 0 ? (
          <div style={{ padding: 40, textAlign: "center", color: "#64748B" }}>No users found in the system.</div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}>
                <th style={{ padding: "16px 24px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.05em" }}>User Details</th>
                <th style={{ padding: "16px 24px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.05em" }}>Role</th>
                <th style={{ padding: "16px 24px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.05em" }}>Order History</th>
                <th style={{ padding: "16px 24px", textAlign: "right", fontSize: 12, fontWeight: 600, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.05em" }}>Joined Date</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                const orders = user.buyer?.orders || [];
                const isSeller = !!user.seller;
                
                return (
                  <tr key={user.id} style={{ borderBottom: "1px solid #F1F5F9" }}>
                    <td style={{ padding: "20px 24px", verticalAlign: "top" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#E0F2FE", color: "#0284C7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700 }}>
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, color: "#1E293B", fontSize: 15 }}>{user.name}</div>
                          <div style={{ color: "#64748B", fontSize: 13 }}>{user.email}</div>
                          {user.phone && <div style={{ color: "#94A3B8", fontSize: 12, marginTop: 2 }}>{user.phone}</div>}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "20px 24px", verticalAlign: "top" }}>
                      {user.role === "ADMIN" ? (
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", background: "#F1F5F9", color: "#475569", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
                          <Shield size={12} /> Admin
                        </span>
                      ) : isSeller ? (
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", background: "#FEF3C7", color: "#D97706", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
                          <Store size={12} /> Seller
                        </span>
                      ) : (
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", background: "#E6F4EA", color: "#0F5D3E", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
                          <User size={12} /> Buyer
                        </span>
                      )}
                    </td>
                    <td style={{ padding: "20px 24px", verticalAlign: "top" }}>
                      {orders.length === 0 ? (
                        <span style={{ color: "#94A3B8", fontSize: 13 }}>No orders placed yet</span>
                      ) : (
                        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                          {orders.map((order) => (
                            <div key={order.id} style={{ background: "#F8FAFC", padding: 12, borderRadius: 8, border: "1px solid #E2E8F0" }}>
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                                <span style={{ fontSize: 12, fontWeight: 700, color: "#475569" }}>Order #{order.id.slice(-6).toUpperCase()}</span>
                                <span style={{ fontSize: 12, fontWeight: 700, color: "#10B981" }}>₹{order.total.toLocaleString()}</span>
                              </div>
                              <div style={{ fontSize: 12, color: "#64748B", display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                                <CheckCircle2 size={12} color="#10B981" /> {order.status}
                              </div>
                              <div style={{ fontSize: 12, color: "#94A3B8" }}>
                                {order.items.length} item(s) • {new Date(order.createdAt).toLocaleDateString()}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: "20px 24px", verticalAlign: "top", textAlign: "right" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6, color: "#64748B", fontSize: 13 }}>
                        <Calendar size={14} />
                        {new Date(user.createdAt).toLocaleDateString("en-IN", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      </div>
    </div>
  );
}
