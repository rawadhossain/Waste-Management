import { type NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { completeRouteBin } from "@/lib/actions"

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string; binId: string }> }) {
  const session = await auth()

  if (session?.user?.role !== "DRIVER" && session?.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { id, binId } = await params

    await completeRouteBin(id, binId)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error completing bin:", error)
    return NextResponse.json({ error: "Failed to complete bin" }, { status: 500 })
  }
}
