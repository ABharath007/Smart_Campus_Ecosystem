# 🗺️ Smart Campus Ecosystem - Visual Route Map

## Route Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Entry Point                              │
│            http://localhost:5173 (App Root)                  │
└──────────────────────┬──────────────────────────────────────┘
                       │
        ┌──────────────┴──────────────┐
        │ Check: Has Auth Token?      │
        └──────────────┬──────────────┘
                       │
        ┌──────────────┴──────────────┐
        │ NO             YES           │ 
        ▼                ▼             │
    /login          Check Role      │
   (Login Page)         │           │
        │          ┌────┴────┐      │
        │          │         │      │
        │      Student    Admin     │
        │          │         │      │
        └──────────┼─────────┼──────┘
                   ▼         ▼
              /dashboard  /dashboard
                   │         │
         (Main Dashboard) Can access:
                   │         ├─ /admin
                   │         ├─ /admin/users
                   │         ├─ /admin/events
                   │         └─ /admin/clubs
                   │
       ┌───────────┼────────────────────┐
       │           │                    │
       ▼           ▼                    ▼
   /events      /clubs            /calendar
   /feedback    /notifications    /profile
   /lost-found  /settings         /analytics
```

---

## Authentication Routes (Public)

```
┌─────────────────────────────────────────┐
│         PUBLIC/UNAUTHENTICATED          │
├─────────────────────────────────────────┤
│                                         │
│  /login              /register          │
│   └─ Email input      └─ Full form     │
│   └─ Password         └─ Register btn   │
│   └─ Remember me      └─ Back to login  │
│                                         │
│  /forgot-password                       │
│   └─ Email input                        │
│   └─ Reset password                     │
│   └─ Back to login                      │
│                                         │
│  /offline                               │
│   └─ Offline support info               │
│                                         │
└─────────────────────────────────────────┘

Flow:
  /login  ────┐
              ├──► /register ──► /login ──► /dashboard
  /login  ────┤
              └──► /forgot-password ──► /login ──► /dashboard
```

---

## Dashboard Hub Routes (Protected)

```
                         /dashboard
                             │
                    (Main Dashboard Home)
                             │
          ┌──────────────────┼──────────────────┐
          │                  │                  │
          ▼                  ▼                  ▼
      /events           /clubs              /calendar
      /feedback         /lost-found         /notifications
      /profile          /analytics          /settings
```

---

## Events Ecosystem

```
                    /events (List View)
                          │
         ┌────────────────┼────────────────┐
         │                │                │
         ▼                ▼                ▼
    /events/:id       /events/add      /events/:id/edit
   (Event Details)   (Create Event)   (Edit Event)
         │                │                │
         ├─ Register      ├─ Save          ├─ Update
         ├─ View attendees│─ Discard       └─ Back
         ├─ Share event   └─ Back
         └─ Report issue

Event Details Page (/events/:id)
├─ Title & Description
├─ Date, Time, Location
├─ Organizer Info
├─ Attendees List
├─ Event Map
└─ Actions:
   ├─ Register/Unregister
   ├─ Share
   └─ Report

Admin can also:
├─ Edit event (/events/:id/edit)
├─ Delete event
└─ Moderate content
```

---

## Clubs Ecosystem

```
                    /clubs (List View)
                          │
         ┌────────────────┼────────────────┐
         │                │                │
         ▼                ▼                ▼
    /clubs/:id       Browse            Search/Filter
   (Club Details)    All Clubs         By Category
         │
         ├─ Club Info
         ├─ Member List
         ├─ Club Events
         ├─ Contact Info
         └─ Actions:
            ├─ Join/Leave
            ├─ View Members
            └─ See Club Events
                     │
                     ▼
                 /events (filtered by club)
```

---

## User Profile Ecosystem

```
                      /profile
                   (View Profile)
                          │
         ┌────────────────┼────────────────┐
         │                │                │
         ▼                ▼                ▼
    /profile/edit    /settings         Logout
   (Edit Profile)   (Preferences)    (Go to /login)
         │
    ├─ Name
    ├─ Email
    ├─ Phone
    ├─ Bio
    ├─ Photo
    └─ Department

Settings Page (/settings)
├─ Privacy
├─ Notifications
├─ Dark Mode
├─ Language
└─ Logout
```

---

## Admin Control Panel

```
                        /admin
                   (Admin Dashboard)
                          │
         ┌────────────────┼────────────────┐
         │                │                │
         ▼                ▼                ▼
    /admin/users     /admin/events    /admin/clubs
   (User Mgmt)      (Event Moderation) (Club Moderation)
         │                │                │
    ├─ List users    ├─ Approve events ├─ Approve clubs
    ├─ Ban users     ├─ Reject events  ├─ Reject clubs
    ├─ View profile  ├─ Edit events    ├─ Edit clubs
    ├─ Change roles  ├─ Delete events  ├─ Delete clubs
    └─ Reports       └─ View reports   └─ Reports

Can navigate back to:
└─ /dashboard (switch to user view)
```

---

## Lost & Found Flow

```
                    /lost-found
                   (Items List)
                          │
         ┌────────────────┼────────────────┐
         │                │                │
         ▼                ▼                ▼
  Lost Items        Found Items         Actions
     │                  │
     ├─ Search         ├─ Search         ├─ Report Lost
     ├─ Filter          ├─ Filter         ├─ Report Found
     └─ Sort            └─ Sort           └─ Contact

Report Lost (/lost-found/report-lost)
├─ Item Name
├─ Description
├─ Category
├─ Date Lost
├─ Location
└─ Photo

Report Found (/lost-found/report-found)
├─ Item Name
├─ Description
├─ Category
├─ Date Found
├─ Location
└─ Photo
```

---

## Feedback System

```
                      /feedback
                   (Feedback Form)
                          │
         ┌────────────────┼────────────────┐
         │                │                │
         ▼                ▼                ▼
    Feedback Form    Submit            Back
  ├─ Type
  ├─ Subject
  ├─ Message
  ├─ Attachment
  └─ Anonymous?
                          │
                          ▼
                    /feedback/list
                  (Feedback History)
                          │
                    ├─ View Feedback
                    ├─ See Responses
                    ├─ Filter by Type
                    └─ Filter by Date
```

---

## Calendar Views

```
                     /calendar
                  (Calendar View)
                          │
         ┌────────────────┼────────────────┐
         │                │                │
         ▼                ▼                ▼
   Monthly View     Weekly View       Daily View
         │
    ├─ Color-coded events
    ├─ Click event to view
    ├─ Upcoming sidebar
    └─ Category filter
         │
         ▼
    /calendar/shared
    (Shared Events)
    ├─ Events shared with me
    ├─ Public events
    └─ By category
```

---

## Complete Site Map

```
Smart Campus Ecosystem
│
├── 🔐 Authentication (Public)
│   ├── /login
│   ├── /register
│   ├── /forgot-password
│   └── /offline
│
├── 📊 Dashboard Hub (Protected)
│   ├── /dashboard (Main)
│   └── /analytics
│
├── 🎉 Events
│   ├── /events
│   ├── /events/:id
│   ├── /events/add
│   └── /events/:id/edit
│
├── 🎓 Clubs
│   ├── /clubs
│   └── /clubs/:id
│
├── 🔍 Lost & Found
│   ├── /lost-found
│   ├── /lost-found/report-lost
│   └── /lost-found/report-found
│
├── 💬 Feedback
│   ├── /feedback
│   └── /feedback/list
│
├── 👤 Profile & Settings
│   ├── /profile
│   ├── /profile/edit
│   └── /settings
│
├── 📅 Calendar
│   ├── /calendar
│   └── /calendar/shared
│
├── 🔔 Notifications
│   └── /notifications
│
└── 👨‍💼 Admin (Protected - Admin Only)
    ├── /admin
    ├── /admin/users
    ├── /admin/events
    └── /admin/clubs
```

---

## User Journey Examples

### 👤 First-Time User Journey

```
Visit http://localhost:5173
        │
        ▼
  See LOGIN page ✓ (Fixed!)
        │
   Enter email & password
        │
        ▼
   /dashboard
        │
   Click "Explore Events"
        │
        ▼
   /events
        │
   Click event card
        │
        ▼
   /events/:id
        │
   Click "Register"
        │
        ▼
   /dashboard (with new event!)
```

### 🎓 Club Discovery Journey

```
/dashboard
    │
 Click Clubs
    │
    ▼
/clubs (Browse clubs)
    │
 Click club card
    │
    ▼
/clubs/:id (View club details)
    │
 Click "Join Club"
    │
    ▼
/dashboard (club now in my clubs!)
    │
 Click "Upcoming Events"
    │
    ▼
/events (filtered - club events)
```

### 🔐 Admin Management Journey

```
/login (with admin creds)
    │
    ▼
/dashboard
    │
 Access Admin (navbar)
    │
    ▼
/admin (Admin Dashboard)
    │
    ├─ "Manage Users" ──► /admin/users
    │   ├─ Review pending users
    │   ├─ Ban inappropriate users
    │   └─ Change roles
    │
    ├─ "Manage Events" ──► /admin/events
    │   ├─ Approve pending events
    │   ├─ Reject events
    │   └─ Moderate content
    │
    └─ "Manage Clubs" ──► /admin/clubs
        ├─ Approve clubs
        ├─ Reject clubs
        └─ Moderate content
```

### 📞 Report Lost Item Journey

```
/dashboard
    │
 Click "Lost & Found"
    │
    ▼
/lost-found
    │
 Click "Report Lost"
    │
    ▼
/lost-found/report-lost
    │
 Fill form (Item details, photo)
    │
    ▼
Submit
    │
    ▼
/lost-found (item now listed)
    │
 Other users can see it!
```

---

## Route Protection Levels

```
┌─────────────────────────────────────────────┐
│  LEVEL 1: PUBLIC (No Protection)            │
│  Routes: /login, /register, /forgot-password│
│  Access: Anyone                              │
│  Check: None                                 │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  LEVEL 2: AUTHENTICATED (Student/Admin)     │
│  Routes: Most of the app (30+ routes)       │
│  Access: Logged-in users                    │
│  Check: Must have valid auth token          │
│  Redirect: /login if no token               │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  LEVEL 3: ADMIN ONLY (Admin-Exclusive)      │
│  Routes: /admin and subroutes (4 routes)    │
│  Access: Admin role users only              │
│  Check: Token + role === "admin"            │
│  Redirect: /dashboard if not admin          │
└─────────────────────────────────────────────┘
```

---

## Quick Reference

| Page | URL | Protection | Icon |
|------|-----|-----------|------|
| Login | `/login` | 🟢 Public | 🔐 |
| Register | `/register` | 🟢 Public | 📝 |
| Dashboard | `/dashboard` | 🔵 Protected | 📊 |
| Events | `/events` | 🔵 Protected | 🎉 |
| Clubs | `/clubs` | 🔵 Protected | 🎓 |
| Calendar | `/calendar` | 🔵 Protected | 📅 |
| Profile | `/profile` | 🔵 Protected | 👤 |
| Notifications | `/notifications` | 🔵 Protected | 🔔 |
| Lost & Found | `/lost-found` | 🔵 Protected | 🔍 |
| Feedback | `/feedback` | 🔵 Protected | 💬 |
| Admin Dashboard | `/admin` | 🔴 Admin Only | 👨‍💼 |
| Manage Users | `/admin/users` | 🔴 Admin Only | 👥 |
| Manage Events | `/admin/events` | 🔴 Admin Only | ✅ |
| Manage Clubs | `/admin/clubs` | 🔴 Admin Only | ✅ |

---

## Starting Your Exploration

**For First-Time Users**:
```
1. Visit: http://localhost:5173
2. See: LOGIN page (you're here!)
3. Sign up or use: user@example.com / password123
4. Explore: Dashboard → Events → Clubs → Calendar
```

**For Admins**:
```
1. Visit: http://localhost:5173
2. Login: admin@example.com / admin123
3. Access: Admin Dashboard (/admin)
4. Manage: Users, Events, Clubs
```

**For Developers**:
```
1. Review: AppRoutes.jsx (all routes defined)
2. Check: ProtectedRoute.jsx (access control)
3. Read: PAGES_CONNECTION_MAP.md (full docs)
4. Start: npm run dev:with-mock
```

---

**Generated**: 2025 | Status: ✅ Complete
