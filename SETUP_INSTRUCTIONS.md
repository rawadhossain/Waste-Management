# Setup Instructions

## ✅ Completed Steps

1. ✅ Fixed middleware configuration for NextAuth v5
2. ✅ Fixed all TypeScript import errors (changed `@/lib/db` to `@prisma/client`)
3. ✅ Fixed field name mismatches (snake_case to camelCase)
4. ✅ Fixed Prisma version compatibility (downgraded to v6)
5. ✅ Fixed peer dependency warnings
6. ✅ Fixed icon imports (RouteIcon → Route)
7. ✅ Fixed route status enum values (uppercase)
8. ✅ Fixed route data structure (routeBins instead of bins)

## 🔧 Required Steps to Complete Setup

### Step 1: Create `.env.local` File

Create a `.env.local` file in the root directory with the following content:

```env
# Database URL (PostgreSQL)
# Replace with your actual NeonDB or PostgreSQL connection string
DATABASE_URL="postgresql://user:password@localhost:5432/wastemanagement?schema=public"

# NextAuth Configuration
# Generate a secure secret with: openssl rand -base64 32
AUTH_SECRET="demo-secret-change-in-production-min-32-chars-required-for-nextauth"

# NextAuth URL
NEXTAUTH_URL="http://localhost:3000"
```

**Important:** 
- Replace `DATABASE_URL` with your actual PostgreSQL database connection string
- For NeonDB: Get the connection string from your Neon dashboard
- For local PostgreSQL: Update user, password, host, and database name

### Step 2: Setup Database

```bash
# Push Prisma schema to database
pnpm run db:push

# Seed database with demo data
pnpm run db:seed
```

Or run both at once:
```bash
pnpm run db:setup
```

### Step 3: Start Development Server

```bash
pnpm run dev
```

The application will be available at `http://localhost:3000`

## 🔑 Demo Accounts

All accounts use password: **admin123**

- **Admin**: `admin@wastemanagement.com`
- **Driver**: `driver@wastemanagement.com`
- **Public**: `public@example.com`

## 📝 Notes

- The project uses **pnpm** as the package manager
- Prisma client has been generated successfully
- All TypeScript errors have been fixed
- Middleware is configured for role-based access control
- The database schema matches the Prisma models

## 🐛 Troubleshooting

**If database connection fails:**
- Verify your `DATABASE_URL` is correct
- Ensure PostgreSQL is running (if using local database)
- Check firewall settings for cloud databases

**If authentication fails:**
- Ensure `AUTH_SECRET` is at least 32 characters
- Clear browser cookies
- Verify `NEXTAUTH_URL` matches your domain

**If Prisma errors occur:**
- Run `pnpm run db:generate` to regenerate Prisma client
- Run `pnpm run db:push` to sync schema
- Check that database tables exist

## 🎯 Next Steps After Setup

1. Access the public dashboard at `/dashboard`
2. Login as admin at `/login` to manage bins and routes
3. Login as driver to view and claim routes
4. Create bins and routes through the admin panel
5. Test the route optimization and pickup workflow


