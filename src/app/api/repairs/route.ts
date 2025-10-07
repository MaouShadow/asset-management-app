import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const repairs = await prisma.repair.findMany({
      include: {
        asset: true,
        assignedUser: true,
      },
    });

    return NextResponse.json(repairs);
  } catch (error) {
    console.error("Error fetching repairs:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { assetId, description } = await request.json();

    if (!assetId || !description) {
      return NextResponse.json({ error: "Asset ID and description are required" }, { status: 400 });
    }

    const repair = await prisma.repair.create({
      data: {
        assetId,
        description,
        assignedTo: session.user.role === "ADMIN" ? null : session.user.id,
      },
      include: {
        asset: true,
        assignedUser: true,
      },
    });

    // Update asset status to UNDER_REPAIR
    await prisma.asset.update({
      where: { id: assetId },
      data: { status: "UNDER_REPAIR" },
    });

    return NextResponse.json(repair, { status: 201 });
  } catch (error) {
    console.error("Error creating repair:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
