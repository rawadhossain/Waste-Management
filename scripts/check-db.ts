import prisma from "../lib/prisma"

async function checkDatabase() {
  try {
    console.log("Checking database connection and data...")
    
    // Check connection
    await prisma.$connect()
    console.log("✓ Database connection successful")
    
    // Check users
    const userCount = await prisma.user.count()
    console.log(`✓ Found ${userCount} users in database`)
    
    if (userCount === 0) {
      console.log("\n⚠️  No users found! You need to seed the database.")
      console.log("Run: npm run db:seed")
      process.exit(1)
    }
    
    // Check for admin user
    const admin = await prisma.user.findUnique({
      where: { email: "admin@wastemanagement.com" },
    })
    
    if (!admin) {
      console.log("\n⚠️  Admin user not found!")
      console.log("Run: npm run db:seed")
      process.exit(1)
    }
    
    console.log(`✓ Admin user found: ${admin.email} (${admin.role})`)
    
    // Check bins
    const binCount = await prisma.bin.count()
    console.log(`✓ Found ${binCount} bins in database`)
    
    // Check routes
    const routeCount = await prisma.route.count()
    console.log(`✓ Found ${routeCount} routes in database`)
    
    console.log("\n✅ Database is properly seeded and ready!")
    
  } catch (error) {
    console.error("❌ Database check failed:", error)
    if (error instanceof Error && error.message.includes("P1001")) {
      console.log("\n⚠️  Cannot connect to database!")
      console.log("Make sure DATABASE_URL is set in .env.local")
    }
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

checkDatabase()

