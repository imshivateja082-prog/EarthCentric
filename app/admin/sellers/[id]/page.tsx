import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle, XCircle, Building2, User, Globe, Hash, FileText } from "lucide-react";
import Link from "next/link";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

async function approveSeller(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  await prisma.seller.update({
    where: { id },
    data: { verificationStatus: "VERIFIED" },
  });
  revalidatePath(`/admin/sellers/${id}`);
  revalidatePath("/admin/sellers");
}

async function rejectSeller(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  await prisma.seller.update({
    where: { id },
    data: { verificationStatus: "REJECTED" },
  });
  revalidatePath(`/admin/sellers/${id}`);
  revalidatePath("/admin/sellers");
}

export default async function SellerDetailAdmin({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const seller = await prisma.seller.findUnique({
    where: { id },
    include: {
      user: true,
      documents: true,
    },
  });

  if (!seller) notFound();

  return (
    <div>
      <Link href="/admin/sellers" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#64748B", textDecoration: "none", marginBottom: 24, fontSize: 14, fontWeight: 500 }}>
        <ArrowLeft size={16} /> Back to Approvals
      </Link>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: "#0F172A", marginBottom: 8, display: "flex", alignItems: "center", gap: 12 }}>
            {seller.businessName}
            {seller.verificationStatus === "VERIFIED" && <span style={{ padding: "4px 10px", background: "#DCFCE7", color: "#16A34A", fontSize: 12, borderRadius: 20, fontWeight: 700 }}>VERIFIED</span>}
            {seller.verificationStatus === "REJECTED" && <span style={{ padding: "4px 10px", background: "#FEE2E2", color: "#DC2626", fontSize: 12, borderRadius: 20, fontWeight: 700 }}>REJECTED</span>}
            {seller.verificationStatus === "UNDER_REVIEW" && <span style={{ padding: "4px 10px", background: "#FEF3C7", color: "#D97706", fontSize: 12, borderRadius: 20, fontWeight: 700 }}>UNDER REVIEW</span>}
            {seller.verificationStatus === "PENDING" && <span style={{ padding: "4px 10px", background: "#F1F5F9", color: "#64748B", fontSize: 12, borderRadius: 20, fontWeight: 700 }}>INCOMPLETE</span>}
          </h1>
          <p style={{ color: "#64748B", display: "flex", alignItems: "center", gap: 8 }}>
            <User size={14} /> Applicant: {seller.user.name} ({seller.user.email})
          </p>
        </div>

        {seller.verificationStatus === "UNDER_REVIEW" && (
          <div style={{ display: "flex", gap: 12 }}>
            <form action={rejectSeller}>
              <input type="hidden" name="id" value={seller.id} />
              <button type="submit" style={{ background: "white", color: "#EF4444", border: "1px solid #EF4444", padding: "10px 20px", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                <XCircle size={18} /> Reject
              </button>
            </form>
            <form action={approveSeller}>
              <input type="hidden" name="id" value={seller.id} />
              <button type="submit" style={{ background: "#10B981", color: "white", border: "none", padding: "10px 20px", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                <CheckCircle size={18} /> Approve
              </button>
            </form>
          </div>
        )}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 32 }}>
        <div style={{ background: "white", padding: 24, borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#1E293B", marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
            <Building2 size={18} color="#0F5D3E" /> Business Overview
          </h2>
          <div style={{ display: "grid", gap: 16 }}>
            <div>
              <div style={{ fontSize: 12, color: "#94A3B8", fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>Business Type</div>
              <div style={{ fontSize: 15, color: "#334155", fontWeight: 500 }}>{seller.category}</div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: "#94A3B8", fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>Sustainability Statement</div>
              <div style={{ fontSize: 14, color: "#334155", lineHeight: 1.6 }}>{seller.description || "N/A"}</div>
            </div>
          </div>
        </div>

        <div style={{ background: "white", padding: 24, borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: "#1E293B", marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
            <Hash size={18} color="#0F5D3E" /> Tax & Registration
          </h2>
          <div style={{ display: "grid", gap: 16 }}>
            <div>
              <div style={{ fontSize: 12, color: "#94A3B8", fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>Website</div>
              <div style={{ fontSize: 15, color: "#334155", fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
                <Globe size={14} color="#94A3B8" /> {seller.website ? <a href={seller.website} target="_blank" rel="noreferrer" style={{ color: "#0F5D3E" }}>{seller.website}</a> : "N/A"}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: "#94A3B8", fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>PAN Code</div>
              <div style={{ fontSize: 15, color: "#334155", fontWeight: 500, letterSpacing: 1 }}>{seller.panNumber || "N/A"}</div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: "#94A3B8", fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>GST Code</div>
              <div style={{ fontSize: 15, color: "#334155", fontWeight: 500, letterSpacing: 1 }}>{seller.gstNumber || "N/A"}</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: "white", padding: 24, borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: "#1E293B", marginBottom: 24, display: "flex", alignItems: "center", gap: 8 }}>
          <FileText size={18} color="#0F5D3E" /> Uploaded Documents
        </h2>
        {seller.documents.length === 0 ? (
          <p style={{ color: "#64748B", fontSize: 14 }}>No documents uploaded.</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
            {seller.documents.map((doc) => (
              <a key={doc.id} href={doc.url} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 16, padding: 16, border: "1px solid #E2E8F0", borderRadius: 12, textDecoration: "none" }}>
                <div style={{ width: 48, height: 48, background: "#F1F5F9", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <FileText size={24} color="#64748B" />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#1E293B", marginBottom: 4 }}>{doc.type.replace("_", " ")}</div>
                  <div style={{ fontSize: 12, color: "#38BDF8", fontWeight: 500 }}>Click to View File</div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
