# ⚡ Smart Campus - Quick Reference Card

## 🚀 Get Started in 3 Steps

### Step 1: Install & Run
```bash
cd Smart_Campus_Ecosystem
npm install --legacy-peer-deps
npm run dev:with-mock
```

### Step 2: Visit App
```
Frontend: http://localhost:5173
Mock API: http://localhost:5000
```

### Step 3: Login
```
👤 User: user@example.com / password123
👨‍💼 Admin: admin@example.com / admin123
```

---

## 📍 You Are Here: Entry Point

```
Visit http://localhost:5173
         ↓
Login page shows (NOT dashboard!) ✓
         ↓
Enter credentials
         ↓
Dashboard appears ✓
```

---

## 🗂️ Main Sections (After Login)

| Section | URL | What You Can Do |
|---------|-----|-----------------|
| **Dashboard** | `/dashboard` | See stats, upcoming events, clubs |
| **Events** | `/events` | Browse, search, register for events |
| **Clubs** | `/clubs` | Find and join campus clubs |
| **Lost & Found** | `/lost-found` | Report lost/found items |
| **Calendar** | `/calendar` | View events in calendar format |
| **Feedback** | `/feedback` | Send feedback to admin |
| **Profile** | `/profile` | View and edit your profile |
| **Notifications** | `/notifications` | Check all notifications |
| **Settings** | `/settings` | Account settings & preferences |

---

## 👨‍💼 Admin Only (If logged in as admin)

| Section | URL | What You Can Do |
|---------|-----|-----------------|
| **Admin Panel** | `/admin` | Manage everything |
| **Users** | `/admin/users` | Ban users, change roles |
| **Events** | `/admin/events` | Approve/reject events |
| **Clubs** | `/admin/clubs` | Approve/reject clubs |

---

## 🔄 Quick Navigation

### From Dashboard
```
📊 Dashboard Home
   ├─ Click Event → /events/:id
   ├─ Click Club → /clubs/:id
   ├─ View All Events → /events
   ├─ View All Clubs → /clubs
   ├─ Check Notifications → /notifications
   └─ Go to Profile → /profile
```

### From Events
```
🎉 Events List
   ├─ Click Event → /events/:id (Event Details)
   ├─ Register → Back to Dashboard
   ├─ Create Event → /events/add
   └─ Back to Dashboard → /dashboard
```

### From Profile
```
👤 Profile
   ├─ Edit Profile → /profile/edit
   ├─ Settings → /settings
   └─ Logout → /login
```

---

## 🎯 Common Tasks

### How to Register for an Event
```
1. Go to /events
2. Click on event
3. Click "Register"
4. Success! Now in /dashboard
```

### How to Join a Club
```
1. Go to /clubs
2. Click on club
3. Click "Join Club"
4. Success! Club added to your list
```

### How to Report Lost Item
```
1. Go to /lost-found
2. Click "Report Lost"
3. Fill form with item details
4. Upload photo
5. Submit
6. Item now visible to others
```

### How to Give Feedback
```
1. Go to /feedback
2. Click "Submit Feedback"
3. Select type (Bug/Suggestion/etc)
4. Write your message
5. Submit
6. Admin will review and respond
```

### How to Change Password (Admin)
```
1. Click Settings (/settings)
2. Click "Change Password"
3. Enter old password
4. Enter new password
5. Confirm
6. Success!
```

---

## 🔐 Understanding Routes

### Public Routes (No Login Needed)
```
/login               - Sign in here
/register            - Create account here
/forgot-password     - Reset forgotten password
/offline             - Offline mode info
```

### Protected Routes (Login Required)
```
/dashboard, /events, /clubs, /calendar,
/profile, /notifications, /feedback,
/lost-found, /settings, /analytics
```

### Admin Routes (Admin Login Required)
```
/admin               - Admin dashboard
/admin/users         - Manage users
/admin/events        - Manage events
/admin/clubs         - Manage clubs
```

---

## 💾 Important Data

### Demo Credentials
```
🟢 Student User:
   Email: user@example.com
   Password: password123
   Role: student

🔵 Admin User:
   Email: admin@example.com
   Password: admin123
   Role: admin
```

### API Endpoints
```
Base URL: http://localhost:5000

Key Endpoints:
  POST /api/auth/login
  POST /api/auth/register
  GET /api/events
  GET /api/clubs
  GET /api/users (admin only)
```

---

## ⚙️ Commands

### Development
```bash
npm run dev              # Frontend only
npm run mock-api        # API only
npm run dev:with-mock   # Both (Recommended)
```

### Build
```bash
npm run build           # Build for production
```

### Testing
```bash
npm run test            # Run tests (if available)
```

---

## 🎨 Design Changes

### What's New
✅ Modern gradient login page
✅ Beautiful register page
✅ Enhanced dashboard with personalized welcome
✅ Improved stat cards with icons
✅ Better event list display
✅ Password visibility toggle
✅ Professional error messages
✅ Smooth animations

### Colors Used
- **Blue**: Primary actions, headers
- **Purple**: Secondary actions, stats
- **Green**: Success, registered items
- **Red**: Errors, warnings

---

## 🐛 Troubleshooting

### Problem: See dashboard instead of login
**Solution**: This has been FIXED! Should now show login page.

### Problem: Can't login
**Check**: 
- Using correct credentials? (see above)
- Mock API running? (npm run dev:with-mock)
- No errors in console? (F12)

### Problem: Pages not loading
**Check**:
- Frontend running? (http://localhost:5173)
- Mock API running? (http://localhost:5000)
- Check browser console for errors

### Problem: Styles look weird
**Solution**: Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

---

## 📚 Full Documentation

For complete details, see:
- **PAGES_CONNECTION_MAP.md** - All 40+ routes
- **VISUAL_ROUTE_MAP.md** - Route diagrams
- **UPDATE_SUMMARY.md** - What's new
- **BACKEND_API_GUIDE.md** - API docs
- **TESTING_GUIDE.md** - Testing procedures

---

## 🎓 Understanding Authentication

```
Login Flow:
  1. Enter email & password
  2. System checks credentials
  3. If correct → Get JWT token
  4. Token stored in browser (localStorage)
  5. Redirect to /dashboard

Access Protected Pages:
  1. App checks: Is token in localStorage?
  2. If yes → Allow access
  3. If no → Redirect to /login

Logout:
  1. Click Logout
  2. Token removed from localStorage
  3. Redirect to /login
  4. Next page visit will show login
```

---

## ✅ Verification Checklist

- [ ] App starts without errors
- [ ] Visiting http://localhost:5173 shows LOGIN (not dashboard)
- [ ] Can login with user@example.com
- [ ] Dashboard shows personalized welcome
- [ ] Can navigate to Events, Clubs, Calendar
- [ ] Can logout and return to login
- [ ] Admin can access /admin
- [ ] All pages are responsive
- [ ] No console errors

---

## 🚨 Key Facts

1. **Root route** (`/`) now redirects to `/login` if not authenticated ✓
2. **Dashboard** only shows after successful login ✓
3. **40+ routes** documented in PAGES_CONNECTION_MAP.md ✓
4. **Modern design** applied to Login, Register, Dashboard ✓
5. **Mock API** required for testing: `npm run dev:with-mock` ✓
6. **Admin panel** at `/admin` for admin users only ✓
7. **Password toggle** for better UX ✓
8. **Responsive** design on all pages ✓

---

## 💡 Pro Tips

1. **Use mock API for development**: `npm run dev:with-mock`
2. **Always hard refresh if styles look wrong**: Ctrl+Shift+R
3. **Check console for errors**: F12 in browser
4. **Use admin account to test moderation**: admin@example.com
5. **Read PAGES_CONNECTION_MAP.md for complete route list**
6. **Check VISUAL_ROUTE_MAP.md for route diagrams**
7. **All protected routes redirect to login if not authenticated**

---

## 🎯 Next Steps

1. ✅ Start development: `npm run dev:with-mock`
2. ✅ Visit http://localhost:5173
3. ✅ See login page (not dashboard!)
4. ✅ Login with demo credentials
5. ✅ Explore the app
6. ✅ Try different features
7. ✅ Check admin panel if using admin account

---

## 📞 Support Resources

- **Route Info**: PAGES_CONNECTION_MAP.md
- **Visual Guide**: VISUAL_ROUTE_MAP.md
- **Changes Made**: UPDATE_SUMMARY.md
- **API Docs**: BACKEND_API_GUIDE.md
- **Testing**: TESTING_GUIDE.md

---

**Version**: 1.0 | **Status**: ✅ Ready | **Last Updated**: 2025
