import { Card, CardContent } from "@/components/ui/card"
import { Trash2, AlertTriangle, CheckCircle } from "lucide-react"

interface StatsCardsProps {
  stats: {
    bins: {
      total_bins: number
      ok_bins: number
      needs_pickup_bins: number
      overflowing_bins: number
      avg_fill_level: number
    }
    routes: {
      total_routes: number
      pending_routes: number
      in_progress_routes: number
      completed_routes: number
    }
  }
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: "Total Bins",
      value: stats.bins.total_bins,
      icon: Trash2,
      color: "bg-blue-100 text-blue-600",
      description: "Active collection points",
    },
    {
      title: "OK Status",
      value: stats.bins.ok_bins,
      icon: CheckCircle,
      color: "bg-emerald-100 text-emerald-600",
      description: "Bins within capacity",
    },
    {
      title: "Needs Pickup",
      value: stats.bins.needs_pickup_bins,
      icon: AlertTriangle,
      color: "bg-amber-100 text-amber-600",
      description: "70-90% full",
    },
    {
      title: "Overflowing",
      value: stats.bins.overflowing_bins,
      icon: AlertTriangle,
      color: "bg-red-100 text-red-600",
      description: "Over 90% capacity",
    },
  ]

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <Card key={card.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${card.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600">{card.title}</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{card.value}</p>
                <p className="text-xs text-slate-500 mt-1">{card.description}</p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
