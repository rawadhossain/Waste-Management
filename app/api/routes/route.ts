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

    const route = await prisma.route.create({
      data: {
        routeName: data.routeName,
        driverId: data.driverId || null,
        status: "PENDING",
        totalDistance: data.totalDistance,
        estimatedTime: data.estimatedTime,
        routeBins: {
          create: data.binIds.map((binId: string, index: number) => ({
            binId,
            sequenceOrder: index + 1,
            completed: false,
          })),
        },
      },
      include: {
        routeBins: {
          include: {
            bin: true,
          },
        },
      },
    })

    await createActivityLog({
      action: "created",
      entityType: "route",
      entityId: route.id,
      details: `Created route ${route.routeName} with ${data.binIds.length} bins`,
    })

    return NextResponse.json(route)
  } catch (error) {
    console.error("[v0] Error creating route:", error)
    return NextResponse.json({ error: "Failed to create route" }, { status: 500 })
  }
}
