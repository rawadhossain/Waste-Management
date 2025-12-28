import { type NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { createActivityLog } from "@/lib/actions"

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()

  if (session?.user?.role !== "ADMIN" && session?.user?.role !== "DRIVER") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { id } = await params
    const data = await request.json()

    const route = await prisma.route.update({
      where: { id },
      data,
    })

    await createActivityLog({
      action: "updated",
      entityType: "route",
      entityId: route.id,
      details: `Updated route ${route.routeName}`,
    })

    return NextResponse.json(route)
  } catch (error) {
    console.error("[v0] Error updating route:", error)
    return NextResponse.json({ error: "Failed to update route" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()

  if (session?.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { id } = await params
    const route = await prisma.route.findUnique({ where: { id } })

    await prisma.route.delete({
      where: { id },
    })

    if (route) {
      await createActivityLog({
        action: "deleted",
        entityType: "route",
        entityId: id,
        details: `Deleted route ${route.routeName}`,
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error deleting route:", error)
    return NextResponse.json({ error: "Failed to delete route" }, { status: 500 })
  }
}
