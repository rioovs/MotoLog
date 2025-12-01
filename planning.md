# Project: MotoLog - Intelligent Vehicle Management System

## 1. Project Overview
MotoLog is a comprehensive vehicle maintenance tracking application. It allows users to track oil changes, service history, and tax deadlines with smart reminders. The system includes a Dashboard for financial analysis and supports two roles: **Admin** and **User**.

## 2. Development Strategy
* **Environment:** Local Development (No Docker for now). Services will run on `localhost`.
* **Repository Structure:** Monorepo-style (Folders: `backend`, `web`, `mobile`).
* **Web Template:** Use [shadcn-admin](https://github.com/satnaing/shadcn-admin.git) as the foundation for the Web Dashboard UI to ensure a professional, responsive admin panel look.

## 3. Technology Stack (Latest Stable Versions)

### A. Backend (`/backend`)
* **Runtime:** Node.js v20+ (LTS).
* **Framework:** NestJS v10 (TypeScript).
* **Database:** PostgreSQL v16 (Local Installation).
* **ORM:** Prisma v5.
* **Auth:** Passport.js (JWT + Google OAuth 2.0).
* **File Storage:** Local disk storage (Multer) for vehicle photos.

### B. Frontend Web (`/web`)
* **Framework:** Next.js 14 (App Router).
* **Language:** TypeScript.
* **UI Template:** **Shadcn Admin** (Tailwind CSS + Shadcn/UI).
* **State Management:** TanStack Query (v5).
* **Charts:** Recharts (for Financial Dashboard).
* **Forms:** React Hook Form + Zod.

### C. Frontend Mobile (`/mobile`)
* **Framework:** React Native (Expo SDK 52).
* **Router:** Expo Router v3.
* **UI Library:** **React Native UI Kitten v5** (Eva Design System).
* **Icons:** Eva Icons.

---

## 4. Database Schema (PostgreSQL + Prisma)

### Roles & Users
* **Role Enum:** `USER`, `ADMIN`.
* **User:** `id`, `email`, `password` (optional if Google), `name`, `role` (default: USER), `googleId`.

### Garage (Vehicles)
* **Vehicle:** `id`, `userId`, `name` (e.g., Vario 150), `plateNumber`, `photoUrl`, `currentOdometer`, `dailyUsageAvg` (Int, default 20km).

### Maintenance (Service Logs)
* **ServiceLog:** `id`, `vehicleId`, `date`, `odometerAtService`, `totalCost` (Float), `notes`.
* **ServiceType:** `OIL_CHANGE`, `TUNE_UP`, `PART_REPLACEMENT`, `OTHER`.

### Legal (Taxes)
* **TaxRecord:** `id`, `vehicleId`, `type` (ANNUAL_STNK, FIVE_YEAR_PLAT), `dueDate`, `cost`, `isPaid`.

---

## 5. Features & Business Logic

### A. Authentication & Roles
* **Google Login:** Auto-registers as `USER`.
* **Admin:** Can see/edit ALL vehicles, Manage Users (Ban/Change Role).
* **User:** Can only CRUD their own vehicles.

### B. Dashboard (Web - Analysis)
* **Financial Chart:** Bar chart showing Monthly Spending (Service vs. Tax).
* **Timeline:** Upcoming Tax Due Dates & Predicted Oil Changes.
* **Fleet Status:** Summary (e.g., "2 Vehicles need attention").

### C. Logic: Reminders
* **Oil Prediction:** `Next Service Date = Last Service Date + ((Interval KM) / Daily Usage)`.
* **Tax Reminder:** Notification at H-30, H-7, H-1 before `dueDate`.

### D. Mobile Specifics (UI Kitten)
* **Gauge Visualization:** Circular progress bar for Oil Life.
* **Quick Add:** One-tap logging for service.

---

## 6. Step-by-Step Implementation Plan

### Phase 1: Setup & Infrastructure (Local)
1.  **Backend:** Initialize NestJS. Configure generic PostgreSQL connection (Localhost:5432).
2.  **Web:** Clone/Scaffold `shadcn-admin` into the `/web` folder. Clean up unused example pages but keep the Layout (Sidebar/Header).
3.  **Mobile:** Initialize Expo with TypeScript.

### Phase 2: Backend Core
1.  Setup Prisma Schema.
2.  Implement Auth Module (Google Strategy + JWT Guard).
3.  Implement Roles Guard (`@Roles('ADMIN')`).

### Phase 3: Web Development (Admin Panel)
1.  Connect Next.js to NestJS API using Axios/TanStack Query.
2.  **Dashboard:** Implement Recharts for spending analysis.
3.  **Garage Page:** CRUD Vehicles with Photo Upload.
4.  **Tax Page:** Calendar view or List view for deadlines.

### Phase 4: Mobile Development
1.  Setup UI Kitten ApplicationProvider.
2.  Build "Home Screen" with Oil Gauge.
3.  Build "Service Input" screen.

### Phase 5: Final Polish
1.  Test Logic (User A cannot see User B's data).
2.  Verify Tax Reminders.