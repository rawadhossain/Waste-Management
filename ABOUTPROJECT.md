Build a Smart Waste Management & Route Optimization Web Application that simulates sensor-based waste bins, monitors their fill levels, automatically prioritizes pickups, and generates optimized pickup routes for waste collection trucks.
The core logic is: Bin fill level → system decides urgency → routes are generated → trucks pick up only required bins
The system’s intelligence must be entirely driven by bin fill levels.
 No manual scheduling. No arbitrary routes.
 Trucks must only pick up bins when the system decides they need pickup.
add some dummy data of bins for the dashboard to work as expected. Keep room for edit later when actual bin will be connected
Tech Stack (Mandatory)
Frontend + Backend: Next.js (App Router)


Database: NeonDB (PostgreSQL)


ORM: Prisma


Authentication: NextAuth (Auth.js)


Maps: keep it empty for now (will integrate later)


Deployment-ready architecture (even if not deployed)
Core Concept (DO NOT MISINTERPRET)
Each waste bin has a fill level (0–100%), simulated via database updates.
Bin Status Rules (Strict)
fillLevel < 70% → OK


70% ≤ fillLevel < 90% → NeedsPickup


fillLevel ≥ 90% → Overflowing
These statuses must be:
Automatically computed


Stored in the database


Used as the only criteria for route generation
User Roles & Access Control (RBAC)
1. Public User (No Login)
Read-only access
Dashboard showing:


Total bins


Number of bins per status


Pickups today


Interactive map showing:


Bin locations


Color-coded by status


Cannot edit or trigger anything
2. Admin (Login Required)
Full system control
Manage:


Bins (CRUD)


Zones


Trucks


Users (assign roles)


View:


Real-time bin status


All routes


Pickup logs


Maintenance & audit logs


Trigger: Daily route generation


Cannot manually choose bins for routes (system decides)
3. Truck Driver (Login Required)
Highly restricted
After login, driver can:


View only their assigned route


See:


Ordered pickup stops


Map with optimized path


Mark bins as “picked up”


On pickup:


Bin fill level resets to 0


Pickup event is logged


No admin access


No analytics access
Application Pages & Structure
Public
/ → Public dashboard


/map → Map with bin statuses


Authentication
/login → Admin / Driver login only


Admin
/admin/dashboard


/admin/bins


/admin/zones


/admin/trucks


/admin/routes


/admin/logs


Driver
/driver/route


/driver/history



Database Requirements (Prisma)
Must include (minimum):
User (role: ADMIN | DRIVER)


Bin


location (lat, long)


fillLevel


status


zoneId


Zone


Truck


capacity


Route


date


truckId


RouteStop


routeId


binId


order


PickupLog


MaintenanceLog


AuditLog


Relationships must be correctly modeled and enforced.
Route Optimization Logic (Simple but Correct)
Input:


Bins with status NeedsPickup or Overflowing


Truck capacity


Zone grouping


Output:


One or more routes per day


Ordered list of bins per route


Rules:


Overflowing bins have highest priority


OK bins must NEVER appear in routes


Routes must be deterministic and explainable (no black-box ML)
Sensor Simulation
Since hardware is under development:
Simulate sensor readings via:


Admin-triggered updates


Scheduled backend jobs (optional)


On update:


Fill level changes


Status recalculates automatically


Dashboard updates
UI / UX Expectations
Clean, minimal dashboard


Clear color coding:


Green → OK


Yellow → NeedsPickup


Red → Overflowing


Maps must be interactive (implement later)


Role-based navigation (users should never see pages they are not authorized for)
Non-Functional Requirements
Type-safe Prisma queries


Secure API routes


Role-protected server actions


Clean folder structure


Scalable schema (real sensors can replace simulation later)
What NOT to Build
❌ Manual pickup scheduling


❌ Manual bin selection for routes


❌ Over-engineered ML routing


❌ Separate backend server


❌ Mobile app (web only)
Final Goal
The final system must clearly demonstrate: How real-time bin fill data leads to automated, optimized waste collection decisions.
This is a decision-support smart city system, not a CRUD dashboard.


