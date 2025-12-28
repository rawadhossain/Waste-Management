"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Navigation } from "lucide-react"
import type { Route } from "@prisma/client"

export function DriverRoutesList({ routes, driverId }: { routes: Route[]; driverId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState<string | null>(null)

  const handleClaimRoute = async (routeId: string) => {
    setLoading(routeId)
    try {
      const response = await fetch(`/api/routes/${routeId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          driverId: driverId,
          status: "IN_PROGRESS",
        }),
      })

      if (response.ok) {
        router.refresh()
      }
    } catch (error) {
      console.error("[v0] Error claiming route:", error)
    } finally {
      setLoading(null)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PENDING":
        return (
          <Badge variant="outline" className="border-slate-500 text-slate-700 bg-slate-50">
            Available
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

  const myRoutes = routes.filter((r) => r.driverId === driverId)
  const availableRoutes = routes.filter((r) => !r.driverId)

  return (
    <div className="space-y-6">
      {myRoutes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>My Assigned Routes</CardTitle>
            <CardDescription>Routes you are currently responsible for</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {myRoutes.map((route) => (
                <div key={route.id} className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-semibold text-slate-900 text-lg">{route.routeName}</span>
                        {getStatusBadge(route.status)}
                      </div>
                      {route.totalDistance && (
                        <div className="flex items-center gap-4 text-sm text-slate-600">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {route.totalDistance} km
                          </div>
                          {route.estimatedTime && (
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {route.estimatedTime} min
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <Button onClick={() => router.push(`/driver/routes/${route.id}`)}>
                      <Navigation className="h-4 w-4 mr-2" />
                      {route.status === "IN_PROGRESS" ? "Continue" : route.status === "COMPLETED" ? "View" : "Start"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {availableRoutes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Available Routes</CardTitle>
            <CardDescription>Unassigned routes you can claim</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {availableRoutes.map((route) => (
                <div key={route.id} className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-semibold text-slate-900">{route.routeName}</span>
                        {getStatusBadge(route.status)}
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => handleClaimRoute(route.id)}
                      disabled={loading === route.id}
                    >
                      {loading === route.id ? "Claiming..." : "Claim Route"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {myRoutes.length === 0 && availableRoutes.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-slate-600">No routes available at the moment.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
