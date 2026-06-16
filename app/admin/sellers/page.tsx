import { prisma } from "@/lib/prisma";
import { CheckCircle, XCircle, Clock, Building2, User, Mail, Calendar, Eye } from "lucide-react";
import { revalidatePath } from "next/cache";
import Link from "next/link";

export const dynamic = "force-dynamic";

async function approveSeller(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  await prisma.seller.update({
    where: { id },
    data: { verificationStatus: "VERIFIED" },
  });
  revalidatePath("/admin/sellers");
}

async function rejectSeller(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  await prisma.seller.update({
    where: { id },
    data: { verificationStatus: "REJECTED" },
  });
  revalidatePath("/admin/sellers");
}

export default async function SellersAdminPage() {
  const sellers = await prisma.seller.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: "#0F172A", marginBottom: 8 }}>Seller Approvals</h1>
        <p style={{ color: "#64748B" }}>Review and manage new seller applications.</p>
      </div>

      <div style={{ background: "white", borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}>
              <th style={{ padding: "16px 24px", color: "#475569", fontWeight: 600, fontSize: 13, textTransform: "uppercase" }}>Business / Applicant</th>
              <th style={{ padding: "16px 24px", color: "#475569", fontWeight: 600, fontSize: 13, textTransform: "uppercase" }}>Contact</th>
              <th style={{ padding: "16px 24px", color: "#475569", fontWeight: 600, fontSize: 13, textTransform: "uppercase" }}>Applied On</th>
              <th style={{ padding: "16px 24px", color: "#475569", fontWeight: 600, fontSize: 13, textTransform: "uppercase" }}>Status</th>
              <th style={{ padding: "16px 24px", color: "#475569", fontWeight: 600, fontSize: 13, textTransform: "uppercase", textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sellers.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ padding: 40, textAlign: "center", color: "#94A3B8" }}>
                  No seller applications found.
                </td>
              </tr>
            ) : (
              sellers.map((seller) => (
                <tr key={seller.id} style={{ borderBottom: "1px solid #F1F5F9" }}>
                  <td style={{ padding: "16px 24px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 8, background: "#F1F5F9", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Building2 size={20} color="#64748B" />
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: "#1E293B", fontSize: 15 }}>{seller.businessName}</div>
                        <div style={{ color: "#64748B", fontSize: 13, display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                          <User size={12} /> {seller.user.name}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "16px 24px" }}>
                    <div style={{ color: "#475569", fontSize: 14, display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                      <Mail size={14} color="#94A3B8" /> {seller.user.email}
                    </div>
                  </td>
                  <td style={{ padding: "16px 24px" }}>
                    <div style={{ color: "#475569", fontSize: 14, display: "flex", alignItems: "center", gap: 6 }}>
                      <Calendar size={14} color="#94A3B8" /> {seller.createdAt.toLocaleDateString()}
                    </div>
                  </td>
                  <td style={{ padding: "16px 24px" }}>
                    {seller.verificationStatus === "PENDING" && (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 12px", borderRadius: 20, background: "#F1F5F9", color: "#64748B", fontSize: 12, fontWeight: 600 }}>
                        <Clock size={12} /> INCOMPLETE
                      </span>
                    )}
                    {seller.verificationStatus === "UNDER_REVIEW" && (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 12px", borderRadius: 20, background: "#FEF3C7", color: "#D97706", fontSize: 12, fontWeight: 600 }}>
                        <Clock size={12} /> UNDER REVIEW
                      </span>
                    )}
                    {seller.verificationStatus === "VERIFIED" && (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 12px", borderRadius: 20, background: "#DCFCE7", color: "#16A34A", fontSize: 12, fontWeight: 600 }}>
                        <CheckCircle size={12} /> VERIFIED
                      </span>
                    )}
                    {seller.verificationStatus === "REJECTED" && (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 12px", borderRadius: 20, background: "#FEE2E2", color: "#DC2626", fontSize: 12, fontWeight: 600 }}>
                        <XCircle size={12} /> REJECTED
                      </span>
                    )}
                  </td>
                  <td style={{ padding: "16px 24px", textAlign: "right" }}>
                    {seller.verificationStatus === "PENDING" || seller.verificationStatus === "UNDER_REVIEW" ? (
                      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
                        <Link href={`/admin/sellers/${seller.id}`} style={{ background: "#F1F5F9", color: "#475569", border: "none", padding: "6px 16px", borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: "pointer", textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
                          <Eye size={14} /> Review
                        </Link>
                      </div>
                    ) : (
                      <Link href={`/admin/sellers/${seller.id}`} style={{ color: "#38BDF8", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
                        View Record
                      </Link>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
