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
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id } = await context.params;
    const { status, assignedTo } = await request.json();

    const updateData: any = {};
    if (status) updateData.status = status;
    if (assignedTo !== undefined) updateData.assignedTo = assignedTo;

    const repair = await prisma.repair.update({
      where: { id },
      data: updateData,
      include: {
        asset: true,
        assignedUser: true,
      },
    });

    // If completed, update asset status
    if (status === "COMPLETED") {
      await prisma.asset.update({
        where: { id: repair.assetId },
        data: { status: "AVAILABLE" },
      });
    }

    return NextResponse.json(repair);
  } catch (error) {
    console.error("Error updating repair:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id } = await context.params;
    await prisma.repair.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Repair deleted" });
  } catch (error) {
    console.error("Error deleting repair:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
