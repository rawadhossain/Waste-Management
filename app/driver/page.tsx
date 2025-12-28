import { DashboardHeader } from "@/components/dashboard-header"
import { DriverRoutesList } from "@/components/driver-routes-list"
import { getRoutes } from "@/lib/actions"
import { auth } from "@/auth"
import { redirect } from "next/navigation"

export default async function DriverPage() {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  if (session.user.role !== "DRIVER") {
    redirect("/dashboard")
  }

  const routes = await getRoutes()

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader user={session.user} />

      <main className="container mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Routes</h1>
          <p className="text-slate-600 mt-1">View and manage your assigned collection routes</p>
        </div>

        <DriverRoutesList routes={routes} driverId={session.user.id} />
      </main>
    </div>
  )
}
