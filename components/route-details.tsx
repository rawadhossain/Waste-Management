"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, CheckCircle, MapPin, Clock, Navigation2 } from "lucide-react"
import type { Route } from "@prisma/client"

export function RouteDetails({
  route,
  userId,
  userRole,
}: {
  route: Route
  userId: string
  userRole: string
}) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const routeBins = (route as any).routeBins || []
  const completedBins = routeBins.filter((rb: any) => rb.completed).length || 0
  const totalBins = routeBins.length || 0
  const progressPercent = totalBins > 0 ? (completedBins / totalBins) * 100 : 0

  const handleBinComplete = async (binId: string, routeBinId: string) => {
    setLoading(true)
    try {
      const response = await fetch(`/api/routes/${route.id}/bins/${routeBinId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: true }),
      })

      if (response.ok) {
        router.refresh()
      }
    } catch (error) {
      console.error("[v0] Error completing bin:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCompleteRoute = async () => {
    if (!confirm("Mark this route as completed?")) return

    setLoading(true)
    try {
      const response = await fetch(`/api/routes/${route.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "completed" }),
      })

      if (response.ok) {
        router.push("/driver")
      }
    } catch (error) {
      console.error("[v0] Error completing route:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PENDING":
        return (
          <Badge variant="outline" className="border-slate-500 text-slate-700 bg-slate-50">
            Pending
          </Badge>
        )
      case "IN_PROGRESS":
        return (
          <Badge variant="outline" className="border-blue-500 text-blue-700 bg-blue-50">
            In Progress
          </Badge>
        )
      case "COMPLETED":
        return (
          <Badge variant="outline" className="border-emerald-500 text-emerald-700 bg-emerald-50">
            Completed
          </Badge>
        )
    }
  }

  const getBinStatusBadge = (status: string) => {
    switch (status) {
      case "OK":
        return (
          <Badge variant="outline" className="border-emerald-500 text-emerald-700 bg-emerald-50">
            OK
          </Badge>
        )
      case "NeedsPickup":
        return (
          <Badge variant="outline" className="border-amber-500 text-amber-700 bg-amber-50">
            Needs Pickup
          </Badge>
        )
      case "Overflowing":
        return (
          <Badge variant="outline" className="border-red-500 text-red-700 bg-red-50">
            Overflowing
          </Badge>
        )
    }
  }

  const canEdit = userRole === "DRIVER" && route.driverId === userId && route.status === "IN_PROGRESS"

  return (
    <div className="space-y-6">
      <div>
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-slate-900">{route.routeName}</h1>
              {getStatusBadge(route.status)}
            </div>
            {(route as any).driver && <p className="text-slate-600">Driver: {(route as any).driver.name}</p>}
          </div>
          {canEdit && completedBins === totalBins && (
            <Button onClick={handleCompleteRoute} disabled={loading} size="lg">
              <CheckCircle className="h-4 w-4 mr-2" />
              Complete Route
            </Button>
          )}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Route Progress</CardTitle>
          <CardDescription>
            {completedBins} of {totalBins} bins completed
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={progressPercent} className="h-3" />
          <div className="flex items-center justify-between mt-4 text-sm text-slate-600">
            <div className="flex items-center gap-4">
              {route.totalDistance && (
                <div className="flex items-center gap-1">
                  <Navigation2 className="h-4 w-4" />
                  {route.totalDistance} km
                </div>
              )}
              {route.estimatedTime && (
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {route.estimatedTime} min
                </div>
              )}
            </div>
            <span className="font-medium">{Math.round(progressPercent)}% Complete</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Collection Points</CardTitle>
          <CardDescription>Bins to collect in order</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {routeBins.map((routeBin: any, index: number) => {
              const bin = routeBin.bin
              return (
                <div
                  key={routeBin.id}
                  className={`p-4 rounded-lg border-2 ${
                    routeBin.completed
                      ? "bg-emerald-50 border-emerald-200"
                      : index === completedBins
                        ? "bg-blue-50 border-blue-300"
                        : "bg-white border-slate-200"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="pt-1">
                        {routeBin.completed ? (
                          <CheckCircle className="h-6 w-6 text-emerald-600" />
                        ) : (
                          <div className="h-6 w-6 rounded-full border-2 border-slate-300 flex items-center justify-center text-xs font-medium text-slate-600">
                            {index + 1}
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="font-semibold text-slate-900">{bin.binId}</span>
                          {getBinStatusBadge(bin.status)}
                        </div>
                        <div className="flex items-start gap-1 text-sm text-slate-600 mb-2">
                          <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                          <span>{bin.location}</span>
                        </div>
                        <div className="text-sm text-slate-600">
                          Fill Level: {bin.currentFillLevel}/{bin.capacity} (
                          {Math.round((bin.currentFillLevel / bin.capacity) * 100)}%)
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          Coordinates: {bin.latitude.toFixed(6)}, {bin.longitude.toFixed(6)}
                        </div>
                      </div>
                    </div>
                    {canEdit && !routeBin.completed && index === completedBins && (
                      <Button
                        onClick={() => handleBinComplete(bin.id, routeBin.id)}
                        disabled={loading}
                        className="bg-emerald-600 hover:bg-emerald-700"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Mark Complete
                      </Button>
                    )}
                    {routeBin.completed && (
                      <Badge className="bg-emerald-600">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Completed
                      </Badge>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
