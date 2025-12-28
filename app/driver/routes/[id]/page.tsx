import { redirect } from "next/navigation"
import { auth } from "@/auth"
import { getRouteById } from "@/lib/actions"
import { DashboardHeader } from "@/components/dashboard-header"
import { RouteDetails } from "@/components/route-details"

export default async function RouteDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  if (session.user.role !== "DRIVER" && session.user.role !== "ADMIN") {
    redirect("/dashboard")
  }

  const { id } = await params
  const route = await getRouteById(id)

  if (!route) {
    redirect("/driver")
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader user={session.user} />

      <main className="container mx-auto p-6 space-y-6">
        <RouteDetails route={route} userId={session.user.id} userRole={session.user.role} />
      </main>
    </div>
  )
}
