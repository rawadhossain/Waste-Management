import { getBins, getAnalytics } from "@/lib/actions"
import { auth } from "@/auth"
import { DashboardHeader } from "@/components/dashboard-header"
import { BinsMap } from "@/components/bins-map"
import { BinsTable } from "@/components/bins-table"
import { Card, CardContent } from "@/components/ui/card"
import { Trash2, AlertTriangle, TrendingUp, CheckCircle2 } from "lucide-react"

export default async function DashboardPage() {
  const session = await auth()

  const [bins, analytics] = await Promise.all([getBins(), getAnalytics()])

  return (
    <div className="min-h-screen bg-slate-50">
      {session?.user && <DashboardHeader user={session.user} />}

      <main className="container mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Waste Management Dashboard</h1>
          <p className="text-slate-600 mt-1">Real-time monitoring of waste collection points</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total Bins</p>
                  <p className="text-2xl font-bold text-slate-900">{analytics.totalBins}</p>
                </div>
                <Trash2 className="h-8 w-8 text-slate-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Needs Pickup</p>
                  <p className="text-2xl font-bold text-amber-600">{analytics.needsPickup}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-amber-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Avg Fill Level</p>
                  <p className="text-2xl font-bold text-slate-900">{analytics.avgFillLevel}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-slate-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Routes Completed</p>
                  <p className="text-2xl font-bold text-emerald-600">{analytics.completedRoutes}</p>
                </div>
                <CheckCircle2 className="h-8 w-8 text-emerald-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <BinsMap bins={bins} />
          <BinsTable bins={bins} />
        </div>
      </main>
    </div>
  )
}
