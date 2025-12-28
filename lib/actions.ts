"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"
import type { BinStatus, RouteStatus } from "@prisma/client"

// Auth actions
export async function getSession() {
  return await auth()
}

// Bin actions
export async function getBins() {
  return await prisma.bin.findMany({
    orderBy: [{ status: "asc" }, { currentFillLevel: "desc" }],
  })
}

export async function getBinById(id: string) {
  return await prisma.bin.findUnique({
    where: { id },
  })
}

export async function createBin(data: {
  binId: string
  location: string
  latitude: number
  longitude: number
  capacity: number
}) {
  const session = await auth()
  if (session?.user?.role !== "ADMIN") {
    throw new Error("Unauthorized")
  }

  let status: BinStatus = "OK"
  if (data.capacity > 0) {
    const fillPercent = 0 // New bins start empty
    if (fillPercent >= 90) status = "OVERFLOWING"
    else if (fillPercent >= 70) status = "NEEDS_PICKUP"
  }

  const bin = await prisma.bin.create({
    data: {
      binId: data.binId,
      location: data.location,
      latitude: data.latitude,
      longitude: data.longitude,
      capacity: data.capacity,
      currentFillLevel: 0,
      status,
    },
  })

  await createActivityLog({
    action: "created",
    entityType: "bin",
    entityId: bin.id,
    details: `Created bin ${bin.binId} at ${bin.location}`,
  })

  revalidatePath("/admin")
  revalidatePath("/dashboard")

  return bin
}

export async function updateBin(
  id: string,
  data: {
    location?: string
    latitude?: number
    longitude?: number
    capacity?: number
    currentFillLevel?: number
    status?: BinStatus
  },
) {
  const session = await auth()
  if (session?.user?.role !== "ADMIN") {
    throw new Error("Unauthorized")
  }

  let status = data.status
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

  revalidatePath("/admin")
  revalidatePath("/dashboard")

  return bin
}

export async function deleteBin(id: string) {
  const session = await auth()
  if (session?.user?.role !== "ADMIN") {
    throw new Error("Unauthorized")
  }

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

  revalidatePath("/admin")
  revalidatePath("/dashboard")

  return true
}

// Route actions
export async function getRoutes() {
  return await prisma.route.findMany({
    include: {
      driver: {
        select: { id: true, name: true, email: true },
      },
      routeBins: {
        include: {
          bin: true,
        },
        orderBy: {
          sequenceOrder: "asc",
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  })
}

export async function getRouteById(id: string) {
  return await prisma.route.findUnique({
    where: { id },
    include: {
      driver: {
        select: { id: true, name: true, email: true },
      },
      routeBins: {
        include: {
          bin: true,
        },
        orderBy: {
          sequenceOrder: "asc",
        },
      },
    },
  })
}

export async function createRoute(data: {
  routeName: string
  driverId?: string | null
  binIds: string[]
  totalDistance?: number
  estimatedTime?: number
}) {
  const session = await auth()
  if (session?.user?.role !== "ADMIN") {
    throw new Error("Unauthorized")
  }

  const route = await prisma.route.create({
    data: {
      routeName: data.routeName,
      driverId: data.driverId || null,
      status: "PENDING",
      totalDistance: data.totalDistance,
      estimatedTime: data.estimatedTime,
      routeBins: {
        create: data.binIds.map((binId, index) => ({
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

  revalidatePath("/admin")
  revalidatePath("/driver")

  return route
}

export async function updateRoute(
  id: string,
  data: {
    routeName?: string
    driverId?: string | null
    status?: RouteStatus
    totalDistance?: number
    estimatedTime?: number
  },
) {
  const session = await auth()
  if (session?.user?.role !== "ADMIN" && session?.user?.role !== "DRIVER") {
    throw new Error("Unauthorized")
  }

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

  revalidatePath("/admin")
  revalidatePath("/driver")
  revalidatePath(`/driver/routes/${id}`)

  return route
}

export async function deleteRoute(id: string) {
  const session = await auth()
  if (session?.user?.role !== "ADMIN") {
    throw new Error("Unauthorized")
  }

  const route = await prisma.route.findUnique({
    where: { id },
  })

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

  revalidatePath("/admin")
  revalidatePath("/driver")

  return true
}

export async function claimRoute(routeId: string) {
  const session = await auth()
  if (session?.user?.role !== "DRIVER") {
    throw new Error("Unauthorized")
  }

  const route = await prisma.route.update({
    where: { id: routeId },
    data: {
      driverId: session.user.id,
      status: "IN_PROGRESS",
    },
  })

  await createActivityLog({
    action: "claimed",
    entityType: "route",
    entityId: route.id,
    details: `Claimed route ${route.routeName}`,
  })

  revalidatePath("/driver")
  revalidatePath(`/driver/routes/${routeId}`)

  return route
}

export async function completeRouteBin(routeId: string, binId: string) {
  const session = await auth()
  if (session?.user?.role !== "DRIVER") {
    throw new Error("Unauthorized")
  }

  const routeBin = await prisma.routeBin.update({
    where: {
      routeId_binId: {
        routeId,
        binId,
      },
    },
    data: {
      completed: true,
      completedAt: new Date(),
    },
  })

  await prisma.bin.update({
    where: { id: binId },
    data: {
      currentFillLevel: 0,
      status: "OK",
      lastEmptied: new Date(),
    },
  })

  const route = await prisma.route.findUnique({
    where: { id: routeId },
    include: {
      routeBins: true,
    },
  })

  if (route) {
    const allCompleted = route.routeBins.every((rb) => rb.completed)
    if (allCompleted) {
      await prisma.route.update({
        where: { id: routeId },
        data: { status: "COMPLETED" },
      })
    }
  }

  await createActivityLog({
    action: "completed bin",
    entityType: "route_bin",
    entityId: binId,
    details: `Completed bin collection in route`,
  })

  revalidatePath(`/driver/routes/${routeId}`)
  revalidatePath("/dashboard")

  return routeBin
}

// Activity log actions
export async function getActivityLogs() {
  return await prisma.activityLog.findMany({
    include: {
      user: {
        select: { id: true, name: true, email: true },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 50,
  })
}

export async function createActivityLog(data: {
  action: string
  entityType: string
  entityId?: string
  details?: string
}) {
  const session = await auth()

  return await prisma.activityLog.create({
    data: {
      userId: session?.user?.id || null,
      action: data.action,
      entityType: data.entityType,
      entityId: data.entityId,
      details: data.details,
    },
  })
}

// Analytics actions
export async function getAnalytics() {
  const bins = await prisma.bin.findMany()
  const routes = await prisma.route.findMany()

  const totalBins = bins.length
  const needsPickup = bins.filter((b) => b.status === "NEEDS_PICKUP").length
  const overflowing = bins.filter((b) => b.status === "OVERFLOWING").length
  const avgFillLevel = bins.reduce((sum, b) => sum + b.currentFillLevel, 0) / (totalBins || 1)

  const totalRoutes = routes.length
  const completedRoutes = routes.filter((r) => r.status === "COMPLETED").length
  const inProgressRoutes = routes.filter((r) => r.status === "IN_PROGRESS").length
  const pendingRoutes = routes.filter((r) => r.status === "PENDING").length

  return {
    totalBins,
    needsPickup,
    overflowing,
    avgFillLevel: Math.round(avgFillLevel),
    totalRoutes,
    completedRoutes,
    inProgressRoutes,
    pendingRoutes,
    completionRate: totalRoutes > 0 ? Math.round((completedRoutes / totalRoutes) * 100) : 0,
  }
}
