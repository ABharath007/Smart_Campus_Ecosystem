# Smart Campus Ecosystem - Pages Connection Map 🗺️

**Complete Navigation Guide & Route Map**

---

## 📋 Table of Contents
1. [Route Overview](#route-overview)
2. [Authentication Flow](#authentication-flow)
3. [Page Connections by Module](#page-connections-by-module)
4. [Complete Route List](#complete-route-list)
5. [Navigation Trees](#navigation-trees)
6. [Access Control Guide](#access-control-guide)
7. [URL Reference](#url-reference)

---

## Route Overview

### Total Routes: 40+
- **Public Routes**: 3 (Login, Register, ForgotPassword)
- **Protected Routes (Student)**: 30+
- **Protected Routes (Admin Only)**: 4
- **Offline/Special**: 1

### Base URLs
- **Frontend**: `http://localhost:5173`
- **Mock API**: `http://localhost:5000`

---

## Authentication Flow

```
User Visit (http://localhost:5173)
    │
    ├─→ Has Token in localStorage? 
    │   │
    │   ├─→ YES → Check User Role
    │   │   ├─→ Student/Admin → Dashboard (/dashboard)
    │   │   └─→ No Role → Login (/login)
    │   │
    │   └─→ NO → Login (/login) ✓ This is the NEW BEHAVIOR (FIXED)
    │
    └─→ From /login → Register or ForgotPassword
```

### Demo Credentials
```
👤 Student Account:
   Email: user@example.com
   Password: password123

🔐 Admin Account:
   Email: admin@example.com
   Password: admin123
```

---

## Page Connections by Module

### 1. 🔐 Authentication Module
**Access**: Public (No authentication required)

#### Login Page (`/login`)
```
Purpose: User authentication
Route: GET /login
Components: Email input, Password input, Toggle show password, Remember me
Protected: NO
Next Pages:
  ├─→ Register (/register) - New user signup
  ├─→ Forgot Password (/forgot-password) - Password recovery
  └─→ Dashboard (/dashboard) - After successful login
```

#### Register Page (`/register`)
```
Purpose: Create new account
Route: GET /register
Fields: Name, Email, Phone, Roll Number, Password, Confirm Password
Protected: NO
Next Pages:
  ├─→ Login (/login) - After registration success
  └─→ Login (/login) - Already have account link
```

#### Forgot Password Page (`/forgot-password`)
```
Purpose: Password recovery
Route: GET /forgot-password
Fields: Email address
Protected: NO
Next Pages:
  ├─→ Login (/login) - After password reset
  └─→ Login (/login) - Back to login link
```

---

### 2. 📊 Dashboard Module
**Access**: Protected (Students + Admins)

#### Dashboard Home Page (`/dashboard`)
```
Purpose: Main hub, shows stats & upcoming events
Route: GET /dashboard
Protected: YES (ProtectedRoute wrapper)
Components: 
  - Welcome header with user's name
  - 3 stat cards (Upcoming Events, Joined Clubs, Registered Events)
  - List of upcoming events
Available Actions:
  - View event details (click on event)
  - Navigate to Events page
  - Navigate to Clubs page
Next Pages:
  ├─→ Events List (/events) - Browse all events
  ├─→ Clubs List (/clubs) - Browse clubs
  ├─→ Notifications (/notifications) - Check notifications
  ├─→ Profile (/profile) - View user profile
  └─→ Calendar (/calendar) - View calendar
```

#### Analytics Page (`/analytics`)
```
Purpose: View statistics and analytics
Route: GET /analytics
Protected: YES (ProtectedRoute wrapper)
Components:
  - Event attendance charts
  - Club membership trends
  - User activity statistics
Next Pages:
  ├─→ Dashboard (/dashboard) - Main hub
  ├─→ Events List (/events) - Detailed event info
  └─→ Clubs List (/clubs) - Detailed club info
```

---

### 3. 🎉 Events Module
**Access**: Protected (Students + Admins)

#### Events List Page (`/events`)
```
Purpose: Browse and search all campus events
Route: GET /events
Protected: YES (ProtectedRoute wrapper)
Features:
  - Search events by title/description
  - Filter by category/date
  - Sort by upcoming/popular
  - View event cards with preview
Available Actions:
  - Click event to see details
  - Register for event
  - View event on map
Next Pages:
  ├─→ Event Details (/events/:id) - View full event info
  ├─→ Add Event (/events/add) - Create new event
  ├─→ Dashboard (/dashboard) - Main hub
  └─→ Calendar (/calendar) - Calendar view
```

#### Event Details Page (`/events/:id`)
```
Purpose: View comprehensive event information
Route: GET /events/:id
Protected: YES (ProtectedRoute wrapper)
Parameters: Event ID (from URL)
Displays:
  - Event title, description, full details
  - Date, time, location
  - Organizer info
  - Attendees list
  - Event map location
Available Actions:
  - Register/Unregister for event
  - View attendees
  - Share event
  - Report event issue
Next Pages:
  ├─→ Events List (/events) - Back to all events
  ├─→ Edit Event (/events/:id/edit) - If organizer
  └─→ Dashboard (/dashboard) - Main hub
```

#### Add/Edit Event Page (`/events/add` and `/events/:id/edit`)
```
Purpose: Create new or edit existing event
Routes: 
  - POST /events/add
  - PUT /events/:id/edit
Protected: YES (ProtectedRoute wrapper)
Form Fields:
  - Title, Description
  - Date, Time, Duration
  - Location (with map picker)
  - Category
  - Capacity
  - Cover image
Available Actions:
  - Save event
  - Discard changes
  - Add event categories
Next Pages:
  ├─→ Event Details (/events/:id) - View created event
  ├─→ Events List (/events) - Back to all events
  └─→ Dashboard (/dashboard) - Main hub
```

---

### 4. 🎓 Clubs Module
**Access**: Protected (Students + Admins)

#### Clubs List Page (`/clubs`)
```
Purpose: Browse all campus clubs and organizations
Route: GET /clubs
Protected: YES (ProtectedRoute wrapper)
Features:
  - Search clubs by name/description
  - Filter by category/interests
  - View club cards with member count
  - See join status
Available Actions:
  - Click club to see details
  - Join/Leave club
  - View club members
Next Pages:
  ├─→ Club Details (/clubs/:id) - View full club info
  ├─→ Dashboard (/dashboard) - Main hub
  └─→ Events List (/events) - View club events
```

#### Club Details Page (`/clubs/:id`)
```
Purpose: View detailed club information
Route: GET /clubs/:id
Protected: YES (ProtectedRoute wrapper)
Parameters: Club ID (from URL)
Displays:
  - Club name, description, mission
  - Member count and member list
  - Club events
  - Contact info
  - Club achievements/photos
Available Actions:
  - Join/Leave club
  - View members
  - See club events
  - Contact club admin
Next Pages:
  ├─→ Clubs List (/clubs) - Back to all clubs
  ├─→ Events List (/events) - View club's events
  └─→ Dashboard (/dashboard) - Main hub
```

---

### 5. 🔍 Lost & Found Module
**Access**: Protected (Students + Admins)

#### Lost & Found List Page (`/lost-found`)
```
Purpose: Browse lost and found items
Route: GET /lost-found
Protected: YES (ProtectedRoute wrapper)
Features:
  - Search items
  - Filter by Lost/Found status
  - Filter by category/date range
  - View item photos
Available Actions:
  - Click item to see details
  - Report lost item
  - Report found item
  - Contact item owner
Next Pages:
  ├─→ Report Lost (/lost-found/report-lost) - Report lost item
  ├─→ Report Found (/lost-found/report-found) - Report found item
  └─→ Dashboard (/dashboard) - Main hub
```

#### Report Lost Item Page (`/lost-found/report-lost`)
```
Purpose: Report a lost item
Route: GET/POST /lost-found/report-lost
Protected: YES (ProtectedRoute wrapper)
Form Fields:
  - Item name, description
  - Category (bag, key, device, etc.)
  - Date lost, location lost
  - Contact details
  - Photo of item (optional)
Available Actions:
  - Submit lost item report
  - Cancel and go back
  - View my lost item posts
Next Pages:
  ├─→ Lost & Found List (/lost-found) - View all items
  └─→ Dashboard (/dashboard) - Main hub
```

#### Report Found Item Page (`/lost-found/report-found`)
```
Purpose: Report a found item
Route: GET/POST /lost-found/report-found
Protected: YES (ProtectedRoute wrapper)
Form Fields:
  - Item name, description
  - Category
  - Date found, location found
  - Contact details
  - Photo of item
Available Actions:
  - Submit found item report
  - Cancel and go back
  - View my found item posts
Next Pages:
  ├─→ Lost & Found List (/lost-found) - View all items
  └─→ Dashboard (/dashboard) - Main hub
```

---

### 6. 💬 Feedback Module
**Access**: Protected (Students + Admins)

#### Feedback Form Page (`/feedback`)
```
Purpose: Submit feedback/suggestions to administration
Route: GET/POST /feedback
Protected: YES (ProtectedRoute wrapper)
Form Fields:
  - Feedback type (Bug/Feature request/Complaint/Suggestion)
  - Subject
  - Message/Description
  - Attachment (optional)
  - Anonymous feedback toggle
Available Actions:
  - Submit feedback
  - Cancel
  - View submitted feedback
Next Pages:
  ├─→ Feedback List (/feedback/list) - View all feedback
  └─→ Dashboard (/dashboard) - Main hub
```

#### Feedback List Page (`/feedback/list`)
```
Purpose: View submitted feedback and responses
Route: GET /feedback/list
Protected: YES (ProtectedRoute wrapper)
Features:
  - View feedback history
  - See feedback status (pending/reviewed/resolved)
  - View admin responses
  - Filter by type/date
Available Actions:
  - Click feedback to see details
  - Submit new feedback
Next Pages:
  ├─→ Feedback Form (/feedback) - Submit new feedback
  └─→ Dashboard (/dashboard) - Main hub
```

---

### 7. 👤 Profile Module
**Access**: Protected (Students + Admins)

#### User Profile Page (`/profile`)
```
Purpose: View user profile information
Route: GET /profile
Protected: YES (ProtectedRoute wrapper)
Displays:
  - Profile picture
  - Name, email, phone
  - Roll number, department
  - Bio/about section
  - Joined events count
  - Club memberships
Available Actions:
  - Edit profile
  - Change password
  - Manage privacy settings
  - Logout
Next Pages:
  ├─→ Edit Profile (/profile/edit) - Update profile info
  ├─→ Settings (/settings) - Account settings
  └─→ Dashboard (/dashboard) - Main hub
```

#### Edit Profile Page (`/profile/edit`)
```
Purpose: Update user profile information
Route: GET/PUT /profile/edit
Protected: YES (ProtectedRoute wrapper)
Form Fields:
  - Name, email, phone
  - Bio/about
  - Profile picture upload
  - Department, year
  - Interests/skills
Available Actions:
  - Save changes
  - Cancel
  - Upload new profile picture
  - Remove profile picture
Next Pages:
  ├─→ User Profile (/profile) - View updated profile
  └─→ Dashboard (/dashboard) - Main hub
```

#### Settings Page (`/settings`)
```
Purpose: Manage account settings
Route: GET /settings
Protected: YES (ProtectedRoute wrapper)
Settings:
  - Privacy settings
  - Notification preferences
  - Email preferences
  - Dark mode toggle
  - Language selection
  - Logout all devices
Available Actions:
  - Update settings
  - Change password
  - Logout
  - Delete account (optional)
Next Pages:
  ├─→ User Profile (/profile) - View profile
  └─→ Login (/login) - If logout
```

---

### 8. 📅 Calendar Module
**Access**: Protected (Students + Admins)

#### Calendar View Page (`/calendar`)
```
Purpose: View events in calendar format
Route: GET /calendar
Protected: YES (ProtectedRoute wrapper)
Features:
  - Monthly/weekly/daily calendar view
  - Events displayed on dates
  - Color-coded by category
  - Upcoming events sidebar
Available Actions:
  - Click event to see details
  - Switch date range
  - Navigate months
  - Filter by category
Next Pages:
  ├─→ Event Details (/events/:id) - View event info
  ├─→ Events List (/events) - View all events
  └─→ Dashboard (/dashboard) - Main hub
```

#### Shared Events Page (`/calendar/shared`)
```
Purpose: View events shared by other users
Route: GET /calendar/shared
Protected: YES (ProtectedRoute wrapper)
Features:
  - Events shared with me
  - Public events
  - Events by category
Available Actions:
  - View shared event details
  - Accept/reject event
  - Share events
Next Pages:
  ├─→ Event Details (/events/:id) - View event
  └─→ Dashboard (/dashboard) - Main hub
```

---

### 9. 🔔 Notifications Module
**Access**: Protected (Students + Admins)

#### Notifications Page (`/notifications`)
```
Purpose: View all system and activity notifications
Route: GET /notifications
Protected: YES (ProtectedRoute wrapper)
Features:
  - Event reminders
  - Club updates
  - System announcements
  - Activity notifications
  - Filter by type
  - Mark as read/unread
Available Actions:
  - Click notification to go to related page
  - Clear all notifications
  - Manage notification settings
  - Archive notifications
Next Pages:
  ├─→ Dashboard (/dashboard) - Main hub
  ├─→ Events List (/events) - View events
  ├─→ Clubs List (/clubs) - View clubs
  └─→ Event Details (/events/:id) - Event notification target
```

---

### 10. 👨‍💼 Admin Module
**Access**: Protected (Admin Role ONLY)

#### Admin Dashboard Page (`/admin`)
```
Purpose: Main admin control center
Route: GET /admin
Protected: YES (ProtectedRoute + Admin Role Check)
Displays:
  - System statistics
  - User count
  - Total events
  - Pending approvals
  - Recent activities
Available Actions:
  - Manage users
  - Manage events
  - Manage clubs
  - View reports
Next Pages:
  ├─→ Manage Users (/admin/users) - User management
  ├─→ Manage Events (/admin/events) - Event management
  ├─→ Manage Clubs (/admin/clubs) - Club management
  └─→ Dashboard (/dashboard) - Switch to user view
```

#### Manage Users Page (`/admin/users`)
```
Purpose: Manage user accounts and roles
Route: GET /admin/users
Protected: YES (ProtectedRoute + Admin Role Check)
Features:
  - List all users
  - Search/filter users
  - View user details
  - Change user roles
  - Ban/unban users
  - Verify accounts
Available Actions:
  - Edit user role
  - Ban user
  - Unban user
  - View user profile
  - Send message to user
Next Pages:
  ├─→ User Profile (/profile?userId=) - View specific user
  ├─→ Admin Dashboard (/admin) - Main admin hub
  └─→ Dashboard (/dashboard) - Switch to user view
```

#### Manage Events Page (`/admin/events`)
```
Purpose: Moderate and manage all events
Route: GET /admin/events
Protected: YES (ProtectedRoute + Admin Role Check)
Features:
  - List all events
  - Approve/reject events
  - Edit event details
  - Delete events
  - Ban event organizers
  - View event reports
Available Actions:
  - Approve pending events
  - Reject events
  - Edit event
  - Delete event
  - View attendees
Next Pages:
  ├─→ Event Details (/events/:id?admin=true) - View full event
  ├─→ Admin Dashboard (/admin) - Main admin hub
  └─→ Dashboard (/dashboard) - Switch to user view
```

#### Manage Clubs Page (`/admin/clubs`)
```
Purpose: Moderate and manage all clubs
Route: GET /admin/clubs
Protected: YES (ProtectedRoute + Admin Role Check)
Features:
  - List all clubs
  - Approve/reject clubs
  - Edit club details
  - Delete clubs
  - Ban club organizers
  - View club reports
Available Actions:
  - Approve pending clubs
  - Reject clubs
  - Edit club info
  - Delete club
  - View members
Next Pages:
  ├─→ Club Details (/clubs/:id?admin=true) - View full club
  ├─→ Admin Dashboard (/admin) - Main admin hub
  └─→ Dashboard (/dashboard) - Switch to user view
```

---

### 11. 📱 Offline Module
**Access**: Public (No authentication required)

#### Offline Support Page (`/offline`)
```
Purpose: Show offline mode information
Route: GET /offline
Protected: NO
Displays:
  - Offline mode information
  - Available offline features
  - How to use offline mode
  - Sync instructions
Available Actions:
  - Go back online
  - Download for offline use
Next Pages:
  ├─→ Login (/login) - Go back to login
  └─→ Dashboard (/dashboard) - Back to main app
```

---

## Complete Route List

### Public Routes (3)
```
✗ GET    /login                    → Login page
✗ GET    /register                 → Register page
✗ GET    /forgot-password          → Password recovery
✗ GET    /offline                  → Offline support
✗ GET    /                         → Root (redirects to /login if no token)
✗ GET    *                         → Catch-all (redirects to /login if no token)
```

### Protected Routes - Dashboard (2)
```
✓ GET    /dashboard                → Dashboard home
✓ GET    /analytics                → Analytics page
```

### Protected Routes - Events (3+)
```
✓ GET    /events                   → Events list
✓ GET    /events/:id               → Event details
✓ GET    /events/add               → Add event
✓ GET    /events/:id/edit          → Edit event
```

### Protected Routes - Clubs (2)
```
✓ GET    /clubs                    → Clubs list
✓ GET    /clubs/:id                → Club details
```

### Protected Routes - Lost & Found (3)
```
✓ GET    /lost-found               → Items list
✓ GET    /lost-found/report-lost   → Report lost item
✓ GET    /lost-found/report-found  → Report found item
```

### Protected Routes - Feedback (2)
```
✓ GET    /feedback                 → Feedback form
✓ GET    /feedback/list            → Feedback list
```

### Protected Routes - Profile (3)
```
✓ GET    /profile                  → User profile
✓ GET    /profile/edit             → Edit profile
✓ GET    /settings                 → Settings page
```

### Protected Routes - Calendar (2)
```
✓ GET    /calendar                 → Calendar view
✓ GET    /calendar/shared          → Shared events
```

### Protected Routes - Notifications (1)
```
✓ GET    /notifications            → Notifications list
```

### Admin Routes (4) - Admin Role Required
```
✓ GET    /admin                    → Admin dashboard
✓ GET    /admin/users              → Manage users
✓ GET    /admin/events             → Manage events
✓ GET    /admin/clubs              → Manage clubs
```

---

## Navigation Trees

### 📈 User Journey: First-Time User
```
1. Visit: http://localhost:5173
2. Redirect: → /login (FIXED: New behavior!)
3. See: Login page (aesthetic design)
4. Action: Click "Create Account"
5. Go to: /register
6. Fill: Registration form
7. Submit: Creates account
8. Go to: /login (with success message)
9. Login: Enter credentials
10. Dashboard: /dashboard
```

### 📈 User Journey: Returning User (No Changes)
```
1. Visit: http://localhost:5173
2. Redirect: → /dashboard (has token)
3. See: Dashboard home
4. Can navigate to any protected route
```

### 📈 User Journey: Event Discovery Path
```
/dashboard
  ↓ (Click "View All Events")
/events
  ↓ (Click event card)
/events/:id
  ↓ (Click "Register")
/dashboard (auto-redirect after registration)
```

### 📈 User Journey: Club Discovery Path
```
/dashboard
  ↓ (Click "Explore Clubs")
/clubs
  ↓ (Click club card)
/clubs/:id
  ↓ (Click "Join Club")
/dashboard (auto-redirect after joining)
```

### 📈 Admin User Path
```
/login (with admin account: admin@example.com)
  ↓ (Login)
/dashboard
  ↓ (Can access admin features from navbar)
/admin (Admin Dashboard)
  ├─→ /admin/users (Manage Users)
  ├─→ /admin/events (Manage Events)
  └─→ /admin/clubs (Manage Clubs)
```

---

## Access Control Guide

### Route Protection Levels

#### Level 1: Public
```
Routes: /login, /register, /forgot-password, /offline
Access: Anyone (no token required)
Check: None
Redirect: If token exists, might redirect to /dashboard
```

#### Level 2: Authenticated Only
```
Routes: /dashboard, /events, /clubs, /calendar, /notifications, 
        /profile, /feedback, /lost-found
Access: Any logged-in user
Check: Token exists in localStorage
Redirect: If no token → /login
```

#### Level 3: Admin Only
```
Routes: /admin, /admin/users, /admin/events, /admin/clubs
Access: Users with role === "admin"
Check: Token exists AND user.role === "admin"
Redirect: If no token → /login
          If role not admin → /dashboard
```

### Implementation Detail: ProtectedRoute Component
```javascript
// src/components/ProtectedRoute.jsx
const ProtectedRoute = ({ children, requiredRole }) => {
  const token = localStorage.getItem('authToken');
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  if (requiredRole) {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user.role !== requiredRole) {
      return <Navigate to="/dashboard" replace />;
    }
  }
  
  return children;
};
```

---

## URL Reference

### Format: `http://localhost:5173/[route]`

#### Authentication URLs
```
🔐 http://localhost:5173/login
🔐 http://localhost:5173/register
🔐 http://localhost:5173/forgot-password
```

#### Dashboard URLs
```
📊 http://localhost:5173/dashboard
📊 http://localhost:5173/analytics
```

#### Event URLs
```
🎉 http://localhost:5173/events
🎉 http://localhost:5173/events/1 (example ID)
🎉 http://localhost:5173/events/add
🎉 http://localhost:5173/events/1/edit
```

#### Club URLs
```
🎓 http://localhost:5173/clubs
🎓 http://localhost:5173/clubs/1 (example ID)
```

#### Lost & Found URLs
```
🔍 http://localhost:5173/lost-found
🔍 http://localhost:5173/lost-found/report-lost
🔍 http://localhost:5173/lost-found/report-found
```

#### Feedback URLs
```
💬 http://localhost:5173/feedback
💬 http://localhost:5173/feedback/list
```

#### Profile URLs
```
👤 http://localhost:5173/profile
👤 http://localhost:5173/profile/edit
👤 http://localhost:5173/settings
```

#### Calendar URLs
```
📅 http://localhost:5173/calendar
📅 http://localhost:5173/calendar/shared
```

#### Notifications URLs
```
🔔 http://localhost:5173/notifications
```

#### Admin URLs
```
👨‍💼 http://localhost:5173/admin
👨‍💼 http://localhost:5173/admin/users
👨‍💼 http://localhost:5173/admin/events
👨‍💼 http://localhost:5173/admin/clubs
```

#### Special URLs
```
📱 http://localhost:5173/offline
```

---

## Quick Reference Table

| Page | URL | Protected | Admin Only | Breadcrumb Path |
|------|-----|-----------|------------|-----------------|
| Login | `/login` | ❌ | ❌ | Dashboard → Login |
| Register | `/register` | ❌ | ❌ | Home → Register |
| Dashboard | `/dashboard` | ✅ | ❌ | Home → Dashboard |
| Events | `/events` | ✅ | ❌ | Dashboard → Events |
| Clubs | `/clubs` | ✅ | ❌ | Dashboard → Clubs |
| Calendar | `/calendar` | ✅ | ❌ | Dashboard → Calendar |
| Profile | `/profile` | ✅ | ❌ | Dashboard → Profile |
| Feedback | `/feedback` | ✅ | ❌ | Dashboard → Feedback |
| Notifications | `/notifications` | ✅ | ❌ | Dashboard → Notifications |
| Admin Dashboard | `/admin` | ✅ | ✅ | Dashboard → Admin |
| Manage Users | `/admin/users` | ✅ | ✅ | Admin → Users |
| Offline | `/offline` | ❌ | ❌ | Home → Offline |

---

## 🎯 Key Features

✅ **Complete Navigation**: 40+ routes fully documented
✅ **Authentication Flow**: Clear auth check on root route (FIXED)
✅ **Role-Based Access**: Admin vs Student routes separated
✅ **Page Connections**: All inter-page navigation mapped
✅ **Entry Point Fixed**: Login page shows first (not dashboard)
✅ **Aesthetic Design**: Modern UI implemented on Auth & Dashboard pages
✅ **Demo Credentials**: Ready for testing
✅ **Offline Support**: Offline mode included
✅ **Responsive**: Mobile-friendly on all pages

---

## 🚀 Getting Started

### Start Development Server
```bash
# Install dependencies
npm install --legacy-peer-deps

# Start frontend only
npm run dev

# Start frontend + mock API
npm run dev:with-mock
```

### Test Authentication
```
1. Visit: http://localhost:5173
2. See: Login page (you should NOT see dashboard!)
3. Login with: user@example.com / password123
4. See: Dashboard page
5. Logout: Access via Settings page
```

### Navigate Features
- **Dashboard**: See recent events and clubs
- **Events**: Browse, search, register for events
- **Clubs**: Join and explore campus clubs
- **Calendar**: View events in calendar format
- **Profile**: Manage your account
- **Admin** (if admin): Moderate users, events, clubs

---

## 📝 Notes

- All protected routes require valid JWT token in localStorage
- Admin routes additionally check user.role === "admin"
- Unauthenticated users visiting any protected route redirect to `/login`
- The root URL `/` now correctly redirects to `/login` for unauthenticated users ✓
- Dashboard is only accessible after successful login
- All pages use responsive Tailwind CSS design
- Modern aesthetic design applied to Login, Register, and Dashboard

---

**Last Updated**: 2025 | Status: ✅ Complete & Fully Documented
