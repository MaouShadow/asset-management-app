import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    const { returnedAt } = await request.json();

    if (returnedAt) {
      const allocation = await prisma.allocation.findUnique({
        where: { id },
        include: { asset: true },
      });

      if (!allocation) {
        return NextResponse.json({ error: "Allocation not found" }, { status: 404 });
      }

      if (session.user.role !== "ADMIN" && allocation.userId !== session.user.id) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }

      // Update allocation with returnedAt
      const updatedAllocation = await prisma.allocation.update({
        where: { id },
        data: { returnedAt: new Date(returnedAt) },
        include: { user: true, asset: true },
      });

      // Update asset status to AVAILABLE
      await prisma.asset.update({
        where: { id: allocation.assetId },
        data: { status: "AVAILABLE" },
      });

      return NextResponse.json(updatedAllocation);
    }

    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  } catch (error) {
    console.error("Error updating allocation:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
