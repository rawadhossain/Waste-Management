import { type NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { createActivityLog } from "@/lib/actions"
import type { BinStatus } from "@prisma/client"

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()

  if (session?.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { id } = await params
    const data = await request.json()

    let status: BinStatus | undefined = data.status
    if (data.currentFillLevel !== undefined) {
      const bin = await prisma.bin.findUnique({ where: { id } })
      const capacity = data.capacity ?? bin?.capacity ?? 100
      const fillPercent = (data.currentFillLevel / capacity) * 100

      if (fillPercent >= 90) status = "OVERFLOWING"
      else if (fillPercent >= 70) status = "NEEDS_PICKUP"
      else status = "OK"
    }

    const bin = await prisma.bin.update({
      where: { id },
      data: {
        ...data,
        status,
      },
    })

    await createActivityLog({
      action: "updated",
      entityType: "bin",
      entityId: bin.id,
      details: `Updated bin ${bin.binId}`,
    })

    return NextResponse.json(bin)
  } catch (error) {
    console.error("[v0] Error updating bin:", error)
    return NextResponse.json({ error: "Failed to update bin" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()

  if (session?.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { id } = await params
    const bin = await prisma.bin.findUnique({ where: { id } })

    await prisma.bin.delete({
      where: { id },
    })

    if (bin) {
      await createActivityLog({
        action: "deleted",
        entityType: "bin",
        entityId: id,
        details: `Deleted bin ${bin.binId}`,
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error deleting bin:", error)
    return NextResponse.json({ error: "Failed to delete bin" }, { status: 500 })
  }
}
