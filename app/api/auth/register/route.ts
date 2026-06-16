import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, password, role, company } = body;

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 });
    }

    // Create user
    const userRole = role === "seller" ? "SELLER" : "BUYER";
    
    const user = await prisma.user.create({
      data: {
        name,
        email,
        phone,
        password, // In a real app, hash this!
        role: userRole,
      },
    });

    let sellerRecord = null;
    if (role === "seller") {
      // Create pending seller application
      sellerRecord = await prisma.seller.create({
        data: {
          userId: user.id,
          businessName: company || name + "'s Store",
          category: "General",
          state: "Not Specified",
          verificationStatus: "PENDING",
        },
      });
    } else {
      // Create buyer profile
      await prisma.buyer.create({
        data: {
          userId: user.id,
        },
      });
    }

    return NextResponse.json({ success: true, user, seller: sellerRecord });
  } catch (error: any) {
    console.error("Registration error:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
