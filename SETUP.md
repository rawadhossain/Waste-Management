# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Setup Environment Variables

Create `.env.local` file:

```env
DATABASE_URL="postgresql://user:password@host:5432/dbname"
AUTH_SECRET="generate-with-openssl-rand-base64-32"
NEXTAUTH_URL="http://localhost:3000"
```

## Step 3: Setup Database

```bash
# This will push schema and seed demo data
npm run db:setup
```

## Step 4: Start Development Server

```bash
npm run dev
```

## Step 5: Login

Go to http://localhost:3000/login

**Admin Account:**
- Email: admin@wastemanagement.com
- Password: admin123

**Driver Account:**
- Email: driver@wastemanagement.com  
- Password: admin123

**Public Account:**
- Email: public@example.com
- Password: admin123

## Testing Features

### As Admin:
1. Go to `/admin`
2. Create new bins in the "Bins" tab
3. Create routes in the "Routes" tab
4. View activity logs
5. Access analytics at `/analytics`

### As Driver:
1. Go to `/driver`
2. Claim an unassigned route
3. Click on a route to see details
4. Mark bins as completed in sequence
5. Complete the route

### As Public:
1. Go to `/dashboard`
2. View all bins on map and table
3. See real-time status updates
4. No ability to modify data

## Troubleshooting

**Database Connection Error:**
- Verify DATABASE_URL is correct
- Check if PostgreSQL is running
- Test connection with `npx prisma db push`

**Authentication Error:**
- Ensure AUTH_SECRET is set (min 32 characters)
- Clear browser cookies and try again
- Check NEXTAUTH_URL matches your domain

**Seeding Failed:**
- Run `npm run db:push` first
- Then run `npm run db:seed` separately
- Check database has no conflicting data

## Next Steps

1. Customize the color scheme in `app/globals.css`
2. Add your own bin locations in the seed file
3. Configure email notifications for bin alerts
4. Set up production database on Neon/Supabase
5. Deploy to Vercel
