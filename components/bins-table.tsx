"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import type { Bin } from "@prisma/client"
import { formatDistanceToNow } from "date-fns"

export function BinsTable({ bins }: { bins: Bin[] }) {
  const getStatusBadge = (status: string) => {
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
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getProgressColor = (fillLevel: number, capacity: number) => {
    const percent = (fillLevel / capacity) * 100
    if (percent >= 90) return "bg-red-500"
    if (percent >= 70) return "bg-amber-500"
    return "bg-emerald-500"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bin Status</CardTitle>
        <CardDescription>Current fill levels and collection priority</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 max-h-[400px] overflow-y-auto">
          {bins.map((bin) => {
            const fillPercent = (bin.current_fill_level / bin.capacity) * 100

            return (
              <div key={bin.id} className="p-4 bg-slate-50 rounded-lg space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-semibold text-slate-900">{bin.bin_id}</div>
                    <div className="text-sm text-slate-600">{bin.location}</div>
                  </div>
                  {getStatusBadge(bin.status)}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Fill Level</span>
                    <span className="font-medium text-slate-900">
                      {bin.current_fill_level}/{bin.capacity} ({Math.round(fillPercent)}%)
                    </span>
                  </div>
                  <Progress
                    value={fillPercent}
                    className="h-2"
                    indicatorClassName={getProgressColor(bin.current_fill_level, bin.capacity)}
                  />
                </div>

                {bin.last_emptied && (
                  <div className="text-xs text-slate-500">
                    Last emptied {formatDistanceToNow(new Date(bin.last_emptied), { addSuffix: true })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
