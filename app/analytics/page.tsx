import { getAnalyticsData } from "@/lib/analytics"
import { DashboardHeader } from "@/components/dashboard-header"
import { AnalyticsCharts } from "@/components/analytics-charts"
import { AnalyticsMetrics } from "@/components/analytics-metrics"

export default async function AnalyticsPage() {
  const mockUser = {
    id: 1,
    email: "admin@wastemanagement.com",
    name: "Admin User",
    role: "admin" as const,
  }

  const analyticsData = await getAnalyticsData()

  // Assuming demo mode is bypassed, we use mockUser instead of requiring auth
  const user = mockUser

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader user={user} />

      <main className="container mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Analytics & Reports</h1>
          <p className="text-slate-600 mt-1">Comprehensive insights into waste management operations</p>
        </div>

        <AnalyticsMetrics data={analyticsData} />
        <AnalyticsCharts data={analyticsData} />
      </main>
    </div>
  )
}
