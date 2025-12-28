"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Bin } from "@prisma/client"

export function BinsMap({ bins }: { bins: Bin[] }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "OK":
        return "bg-emerald-500"
      case "NeedsPickup":
        return "bg-amber-500"
      case "Overflowing":
        return "bg-red-500"
      default:
        return "bg-slate-500"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "OK":
        return <Badge className="bg-emerald-500 hover:bg-emerald-600">OK</Badge>
      case "NeedsPickup":
        return <Badge className="bg-amber-500 hover:bg-amber-600">Needs Pickup</Badge>
      case "Overflowing":
        return <Badge className="bg-red-500 hover:bg-red-600">Overflowing</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bin Locations</CardTitle>
        <CardDescription>Geographic distribution of waste collection points</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="bg-slate-100 rounded-lg p-6 min-h-[400px] relative overflow-hidden">
          {/* Map visualization */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-100">
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full">
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>
          </div>

          {/* Bin markers */}
          <div className="relative h-full">
            {bins.map((bin, index) => {
              const x = ((bin.longitude + 74.006) / 0.04) * 100
              const y = ((40.811 - bin.latitude) / 0.1) * 100

              return (
                <div
                  key={bin.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                  style={{
                    left: `${Math.max(10, Math.min(90, x))}%`,
                    top: `${Math.max(10, Math.min(90, y))}%`,
                  }}
                >
                  <div className={`w-4 h-4 rounded-full ${getStatusColor(bin.status)} ring-4 ring-white shadow-lg`} />

                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block z-10">
                    <div className="bg-slate-900 text-white text-xs rounded-lg p-3 shadow-xl min-w-[200px]">
                      <div className="font-semibold mb-1">{bin.bin_id}</div>
                      <div className="text-slate-300 mb-2">{bin.location}</div>
                      <div className="flex items-center justify-between">
                        <span>Fill Level:</span>
                        <span className="font-semibold">
                          {bin.current_fill_level}/{bin.capacity}
                        </span>
                      </div>
                      <div className="mt-1">{getStatusBadge(bin.status)}</div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-slate-600">OK</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="text-slate-600">Needs Pickup</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-slate-600">Overflowing</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
