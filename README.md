# Smart Waste Management System

A comprehensive web application for monitoring and optimizing waste collection operations with real-time tracking, route optimization, and analytics.

## Features

### Role-Based Access Control
- **Public Users**: View-only access to bin status and locations (no login required)
- **Drivers**: Route management, bin collection tracking, progress monitoring (login required)
- **Admins**: Full CRUD operations, route creation, analytics, and reporting (login required)

### Core Functionality
- **Real-time Bin Monitoring**: Track fill levels and status (OK, Needs Pickup, Overflowing)
- **Route Optimization**: Create and assign collection routes with priority sorting
- **Driver Interface**: Step-by-step navigation with completion tracking
- **Analytics Dashboard**: Comprehensive insights with charts and performance metrics
- **Activity Logging**: Complete audit trail of all system actions

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth v5 (Auth.js) with JWT
- **UI Components**: Radix UI + Tailwind CSS v4
- **Charts**: Recharts
- **Date Handling**: date-fns

## Getting Started

### Prerequisites
- Node.js 18+ installed
- PostgreSQL database (Neon, Supabase, or local)

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Environment Variables**
   
   Create a `.env.local` file:
   ```env
   DATABASE_URL="postgresql://user:password@host:5432/dbname"
   AUTH_SECRET="your-secret-key-min-32-characters"
   NEXTAUTH_URL="http://localhost:3000"
   ```
   
   Generate AUTH_SECRET:
   ```bash
   openssl rand -base64 32
   ```

3. **Setup Database**
   ```bash
   # Push schema and seed demo data
   npm run db:setup
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Access the Application**
   Open [http://localhost:3000](http://localhost:3000)

## Demo Accounts

All demo accounts use the password: **admin123**

| Role | Email | Access Level |
|------|-------|--------------|
| Admin | admin@wastemanagement.com | Full system control |
| Driver | driver@wastemanagement.com | Route management only |
| Public | public@example.com | View-only dashboard |

## Application Structure

### Pages
- `/` - Landing page with feature showcase
- `/login` - NextAuth authentication
- `/dashboard` - Public dashboard (no auth required)
- `/admin` - Admin panel with CRUD operations (admin only)
- `/driver` - Driver routes and assignments (driver only)
- `/driver/routes/[id]` - Route details and navigation (driver only)
- `/analytics` - Analytics and reporting (admin only)

### Database Schema (Prisma)

**User** - Authentication and roles
- Roles: PUBLIC, ADMIN, DRIVER
- NextAuth integration with session management

**Bin** - Waste collection points
- Location tracking (latitude/longitude)
- Capacity and fill level monitoring
- Auto-status updates based on fill percentage

**Route** - Collection routes
- Driver assignment
- Status: PENDING, IN_PROGRESS, COMPLETED
- Distance and time estimation

**RouteBin** - Route-bin relationships
- Sequence ordering for optimal collection
- Completion tracking with timestamps

**ActivityLog** - Audit trail
- All CRUD operations logged
- User attribution and detailed change logs

## Key Features Explained

### Bin Status Auto-Update
Fill levels automatically determine status:
- **OK**: < 70% capacity (green)
- **NEEDS_PICKUP**: 70-89% capacity (yellow)
- **OVERFLOWING**: ≥ 90% capacity (red)

### Route Creation (Admin)
Admins can create optimized routes:
1. Name the route
2. Select bins from the list
3. Optional: Assign to a specific driver
4. System sequences bins for collection

### Driver Workflow
1. View available or assigned routes at `/driver`
2. Claim unassigned routes
3. Click route to see step-by-step navigation
4. Mark each bin as completed in sequence
5. Route auto-completes when all bins done

### Analytics Dashboard (Admin)
Comprehensive insights:
- Real-time bin status distribution
- 14-day collection trends
- Route completion rates
- Average fill levels
- Activity timeline

## Security

- **Password Hashing**: bcrypt with salt rounds
- **Session Management**: NextAuth v5 with JWT
- **Authorization**: Role-based access on all protected routes
- **SQL Injection Prevention**: Prisma parameterized queries
- **CSRF Protection**: Built into NextAuth

## API Architecture

All data operations use Next.js Server Actions (`lib/actions.ts`) with built-in auth checks:

### Server Actions
- `getBins()` - Fetch all bins
- `createBin()` - Create bin (admin only)
- `updateBin()` - Update bin (admin only)
- `deleteBin()` - Delete bin (admin only)
- `getRoutes()` - Fetch all routes
- `createRoute()` - Create route (admin only)
- `claimRoute()` - Claim route (driver only)
- `completeRouteBin()` - Mark bin complete (driver only)
- `getAnalytics()` - Get system analytics
- `getActivityLogs()` - Get audit logs

## Database Commands

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed demo data
npm run db:seed

# Open Prisma Studio (visual editor)
npm run db:studio

# Setup everything (push + seed)
npm run db:setup
```

## Environment Variables

Required in `.env.local`:

```env
# Database (PostgreSQL)
DATABASE_URL="postgresql://user:password@host:5432/dbname"

# NextAuth
AUTH_SECRET="generate-with-openssl-rand-base64-32"
NEXTAUTH_URL="http://localhost:3000"
```

## Deployment on Vercel

1. Push code to GitHub
2. Import to Vercel
3. Connect Neon/Supabase database integration
4. Add environment variables:
   - `DATABASE_URL` (from database provider)
   - `AUTH_SECRET` (generate new for production)
   - `NEXTAUTH_URL` (your production URL)
5. Deploy!

The database will auto-setup on first deploy. Run seed manually if needed:
```bash
npm run db:seed
```

## Project Structure

```
├── app/                    # Next.js app router pages
│   ├── admin/             # Admin dashboard
│   ├── driver/            # Driver interface
│   ├── dashboard/         # Public dashboard
│   ├── analytics/         # Analytics (admin)
│   └── login/             # Authentication
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── bins-*.tsx        # Bin management components
│   ├── routes-*.tsx      # Route management components
│   └── dashboard-*.tsx   # Dashboard components
├── lib/                   # Utilities and actions
│   ├── actions.ts        # Server actions with auth
│   ├── prisma.ts         # Prisma client singleton
│   └── seed.ts           # Database seeding
├── prisma/
│   └── schema.prisma     # Database schema
├── auth.ts               # NextAuth configuration
└── proxy.ts              # Middleware (Next.js 16)
```

## Troubleshooting

**Database Connection Error:**
- Verify `DATABASE_URL` is correct
- Test with: `npx prisma db push`
- Check PostgreSQL is running

**Authentication Not Working:**
- Ensure `AUTH_SECRET` is at least 32 characters
- Clear browser cookies
- Check `NEXTAUTH_URL` matches your domain

**Prisma Client Error:**
- Run `npm run db:generate`
- Restart dev server

**Seed Failed:**
- Run `npm run db:push` first
- Check for duplicate emails in database
- Delete existing users and re-seed

## Future Enhancements

- Real-time IoT sensor integration
- Mobile app for drivers (React Native)
- Advanced route optimization algorithms
- Push notifications for bin alerts
- Multi-tenant support
- Geofencing for auto check-in
- Weather-based scheduling
- Predictive maintenance
- Export reports (PDF/Excel)
- Multi-language support

## Contributing

This is a demo application. Feel free to fork and customize for your needs.

## License

MIT

---

Built with Next.js 16, Prisma, and NextAuth v5
