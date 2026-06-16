import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { sellerId, businessName, businessType, sustainabilityStatement, website, panCode, gstCode, documents } = body;

    if (!sellerId) {
      return NextResponse.json({ error: "Missing sellerId" }, { status: 400 });
    }

    // Update the seller record
    await prisma.seller.update({
      where: { id: sellerId },
      data: {
        businessName,
        category: businessType, // Using category field to store businessType
        description: sustainabilityStatement,
        website,
        panNumber: panCode,
        gstNumber: gstCode,
        verificationStatus: "UNDER_REVIEW", // Change status to under review
      },
    });

    // Insert the uploaded documents
    if (documents && Array.isArray(documents)) {
      for (const doc of documents) {
        await prisma.sellerDocument.create({
          data: {
            sellerId,
            type: doc.type, // e.g., 'GST', 'PAN', etc.
            url: doc.url,
          },
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error verifying seller:", error);
    return NextResponse.json({ error: error.message || "Failed to submit verification" }, { status: 500 });
  }
}
