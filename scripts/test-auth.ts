import prisma from "../lib/prisma"
import bcrypt from "bcryptjs"

async function testAuth() {
  try {
    console.log("Testing authentication setup...\n")

    // Test database connection
    await prisma.$connect()
    console.log("✓ Database connection successful\n")

    // Find admin user
    const admin = await prisma.user.findUnique({
      where: { email: "admin@wastemanagement.com" },
    })

    if (!admin) {
      console.log("❌ Admin user not found!")
      console.log("Run: npm run db:seed")
      process.exit(1)
    }

    console.log(`✓ Admin user found:`)
    console.log(`  Email: ${admin.email}`)
    console.log(`  Role: ${admin.role}`)
    console.log(`  Password hash: ${admin.password.substring(0, 20)}...\n`)

    // Test password verification
    const testPassword = "admin123"
    const isValid = await bcrypt.compare(testPassword, admin.password)

    if (isValid) {
      console.log("✓ Password verification successful!")
      console.log(`  Password '${testPassword}' matches the hash\n`)
    } else {
      console.log("❌ Password verification failed!")
      console.log(`  Password '${testPassword}' does NOT match the hash\n`)
      process.exit(1)
    }

    console.log("✅ Authentication setup is correct!")
    console.log("\nIf login still fails, try:")
    console.log("1. Restart the dev server: Stop and run 'npm run dev' again")
    console.log("2. Clear browser cookies/cache")
    console.log("3. Check server console for [Auth] logs")

  } catch (error) {
    console.error("❌ Error:", error)
    if (error instanceof Error) {
      console.error("Details:", error.message)
    }
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

testAuth()

