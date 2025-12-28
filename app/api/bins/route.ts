import { type NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { createActivityLog } from "@/lib/actions"

export async function POST(request: NextRequest) {
  const session = await auth()

  if (session?.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const data = await request.json()

    const bin = await prisma.bin.create({
      data: {
        binId: data.binId,
        location: data.location,
        latitude: data.latitude,
        longitude: data.longitude,
        capacity: data.capacity,
        currentFillLevel: 0,
        status: "OK",
      },
    })

    await createActivityLog({
      action: "created",
      entityType: "bin",
      entityId: bin.id,
      details: `Created bin ${bin.binId} at ${bin.location}`,
    })

    return NextResponse.json(bin)
  } catch (error) {
    console.error("[v0] Error creating bin:", error)
    return NextResponse.json({ error: "Failed to create bin" }, { status: 500 })
  }
}
