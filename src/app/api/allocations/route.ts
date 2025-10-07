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

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    let where = {};
    if (session.user.role !== "ADMIN") {
      where = { userId: session.user.id };
    } else if (userId) {
      where = { userId };
    }

    const allocations = await prisma.allocation.findMany({
      where,
      include: {
        user: true,
        asset: true,
      },
    });

    return NextResponse.json(allocations);
  } catch (error) {
    console.error("Error fetching allocations:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { userId, assetId } = await request.json();

    if (!userId || !assetId) {
      return NextResponse.json({ error: "User ID and Asset ID are required" }, { status: 400 });
    }

    // Check if asset is available
    const asset = await prisma.asset.findUnique({
      where: { id: assetId },
    });

    if (!asset || asset.status !== "AVAILABLE") {
      return NextResponse.json({ error: "Asset is not available" }, { status: 400 });
    }

    const allocation = await prisma.allocation.create({
      data: {
        userId,
        assetId,
      },
      include: {
        user: true,
        asset: true,
      },
    });

    // Update asset status
    await prisma.asset.update({
      where: { id: assetId },
      data: { status: "ALLOCATED" },
    });

    return NextResponse.json(allocation, { status: 201 });
  } catch (error) {
    console.error("Error creating allocation:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
