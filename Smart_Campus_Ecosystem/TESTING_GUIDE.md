# 🎓 Smart Campus Ecosystem Frontend - Complete Setup & Testing Guide

## 📋 Summary

Your **Smart Campus Ecosystem Frontend** is now fully built and ready! This guide will help you:

1. ✅ Start the application
2. ✅ Test all features
3. ✅ Connect to backend API
4. ✅ Customize the application

---

## 🎯 Quick Start (3 Steps)

### Step 1: Start the Application
```bash
cd C:\Users\santhosh\Downloads\vibewithai\Smart_Campus_Ecosystem\Smart_Campus_Ecosystem
npm run dev:with-mock
```

This starts:
- **Frontend**: http://localhost:5173
- **Mock API**: http://localhost:5000

### Step 2: Open in Browser
Navigate to: **http://localhost:5173/**

### Step 3: Login with Test Credentials
- **Email**: `user@example.com`
- **Password**: `password123`

---

## 📚 What's Included

### Frontend Features
✅ **Authentication**: Login, Register, Forgot Password
✅ **Dashboard**: Statistics, Upcoming events, Analytics
✅ **Events**: Browse, Register, Create, View Details
✅ **Clubs**: Browse, Join, Leave, View Members
✅ **Lost & Found**: Report, Browse (Lost/Found items)
✅ **Feedback**: Submit, Rate with stars, View all
✅ **Profile**: View, Edit, Settings, Notifications
✅ **Calendar**: Interactive calendar with events
✅ **Admin Panel**: Dashboard, Manage Users/Events/Clubs
✅ **Responsive Design**: Mobile, Tablet, Desktop
✅ **Error Handling**: Proper error messages
✅ **Loading States**: Nice loading spinners

### Architecture
✅ **API Service Layer** - Modular API calls (6 services)
✅ **Protected Routes** - Role-based access control
✅ **Layout System** - Consistent page layouts
✅ **Utility Functions** - Date formatting, validation, etc.
✅ **Tailwind CSS** - Modern responsive styling
✅ **Dark/Light Theme** - Theme variable support

---

## 🔍 Testing Scenarios

### Scenario 1: User Registration & Login
```
1. Click "Register here" on login page
2. Fill in: Name, Email, Phone, Roll Number, Password
3. Click "Sign Up"
4. Login with new credentials
5. ✅ You should see the Dashboard
```

### Scenario 2: Browse Events
```
1. After login, click "Events" in sidebar
2. View all events in grid layout
3. Click on an event to see details
4. Click "Register for Event"
5. ✅ Registration count should increase
```

### Scenario 3: Manage Clubs
```
1. Click "Clubs" in sidebar
2. Browse available clubs
3. Click "Join Club" on any club
4. Click on club to view members
5. Click "Leave Club" to leave
6. ✅ Member count should update
```

### Scenario 4: Report Lost Item
```
1. Click "Lost & Found" in sidebar
2. Click "Report Lost Item" or "Report Found Item"
3. Fill in: Name, Description, Category, Location
4. Upload image
5. Click "Submit"
6. ✅ Item appears in list
```

### Scenario 5: Submit Feedback
```
1. Click "Feedback" in sidebar
2. Fill in: Title, Message, Category, Rating (stars)
3. Click "Submit Feedback"
4. View in "View Feedback" tab
5. ✅ Your feedback appears in the list
```

### Scenario 6: Admin Panel
```
1. Login as admin: admin@example.com / admin123
2. Click "Admin" in sidebar
3. View dashboard with statistics
4. Manage users, events, clubs
5. ✅ Admin features available
```

---

## 🛠️ Running Different Configurations

### Option A: With Mock API (Easy Testing)
```bash
npm run dev:with-mock
```
**Best for**: Testing without a backend

### Option B: Frontend Only
```bash
npm run dev
```
**Best for**: Connecting to your own backend
**Note**: Make sure backend is running on http://localhost:5000

### Option C: Just Mock API (Advanced)
In one terminal:
```bash
npm run mock-api
```
In another terminal:
```bash
npm run dev
```

### Option D: Production Build
```bash
npm run build
npm run preview
```

---

## 🔐 Test Credentials

### Regular User
```
Email: user@example.com
Password: password123
```

### Administrator
```
Email: admin@example.com
Password: admin123
```

### Create New Account
Use the "Register" link to create additional test accounts.

---

## 📖 Navigation Guide

### Sidebar Menu (Desktop)
```
🏠 Dashboard
   ├─ Dashboard Home
   └─ Analytics

🎪 Events
   ├─ Browse Events
   ├─ Event Details
   └─ Add Event

🏛️ Clubs
   ├─ Browse Clubs
   └─ Club Details

🔍 Lost & Found
   ├─ Lost & Found List
   ├─ Report Lost
   └─ Report Found

💬 Feedback
   ├─ Submit Feedback
   └─ View Feedback

📅 Calendar
   ├─ Calendar View
   └─ Shared Events

👤 Profile
   ├─ My Profile
   ├─ Edit Profile
   └─ Settings

🔔 Notifications

👨‍💼 Admin (Admin only)
   ├─ Admin Dashboard
   ├─ Manage Users
   ├─ Manage Events
   └─ Manage Clubs
```

### Navbar (Top)
- Smart Campus Logo
- Search functionality
- Notification Bell
- User Dropdown (Profile, Settings, Logout)
- Mobile Menu Icon

---

## 🎨 Customization Guide

### Change App Logo/Name
Edit `src/layouts/AuthLayout.jsx`:
```jsx
<span className="text-white font-bold text-2xl">SC</span> // Change this
<h1 className="text-3xl font-bold text-gray-900">Smart Campus</h1> // And this
```

### Change Color Scheme
Edit `src/styles/theme.css`:
```css
:root {
  --primary-color: #3b82f6; /* Blue - change this */
  --secondary-color: #a855f7; /* Purple - change this */
  /* ... other colors */
}
```

### Add New Page
1. Create `src/pages/YourFeature/YourPage.jsx`
2. Add to `src/routes/AppRoutes.jsx`:
```jsx
import YourPage from '../pages/YourFeature/YourPage';
// ...
<Route path="/your-path" element={<ProtectedRoute><YourPage /></ProtectedRoute>} />
```

### Modify API Endpoints
All API calls are in `src/api/`:
- `authService.js` - Authentication
- `eventService.js` - Events
- `clubService.js` - Clubs
- `lostFoundService.js` - Lost & Found
- `feedbackService.js` - Feedback
- `notificationService.js` - Notifications

---

## 🐛 Troubleshooting

### Problem: "Cannot find module 'express'"
```bash
npm install express cors body-parser concurrently --legacy-peer-deps
```

### Problem: "Port 5173 already in use"
```bash
# Windows: Kill process on port 5173
Get-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess | Stop-Process -Force
```

### Problem: "Port 5000 already in use"
```bash
# Windows: Kill process on port 5000
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process -Force
```

### Problem: "CORS Error" or "Cannot connect to API"
1. Check `.env` file has `VITE_API_BASE_URL=http://localhost:5000/api`
2. Ensure mock API is running: `npm run mock-api`
3. Check browser console for exact error
4. Restart both frontend and backend

### Problem: "Login not working"
1. Verify you're using correct credentials
2. Check Network tab in browser DevTools
3. Ensure backend is responding
4. Check `.env` configuration

### Problem: "Images not loading"
Mock API uses placeholder images from unsplash and dicebear.
In production, use your own image URLs.

---

## 📱 Browser Compatibility

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📊 Performance Tips

1. **Use browser DevTools** - Check Network & Performance tabs
2. **Enable PWA** - Add service worker for offline support
3. **Optimize images** - Use compressed images in production
4. **Lazy load pages** - Code splitting already implemented
5. **Monitor bundle size** - `npm run build` shows size info

---

## 🚀 Deployment Options

### Option 1: Vercel (Easiest)
```bash
npm install -g vercel
vercel
```

### Option 2: Netlify
Connect GitHub repo to Netlify for auto-deployment

### Option 3: GitHub Pages
Build and deploy to gh-pages branch

### Option 4: Docker
Create Dockerfile and deploy to any container platform

---

## 📚 Files Overview

### Key Files
- `src/App.jsx` - Main app component with routing
- `src/main.jsx` - Entry point
- `src/routes/AppRoutes.jsx` - All route definitions
- `src/api/axiosConfig.js` - API configuration with interceptors
- `.env` - Environment variables
- `tailwind.config.js` - Tailwind configuration

### Service Files
- `src/api/authService.js` - Auth API calls
- `src/api/eventService.js` - Events API calls
- `src/api/clubService.js` - Clubs API calls
- `src/api/lostFoundService.js` - Lost & Found API calls
- `src/api/feedbackService.js` - Feedback API calls
- `src/api/notificationService.js` - Notifications API calls

### Component Files
- `src/components/Navbar.jsx`
- `src/components/Sidebar.jsx`
- `src/components/Footer.jsx`
- `src/components/ProtectedRoute.jsx`
- `src/components/Card.jsx`
- `src/components/Loader.jsx`
- `src/components/SearchBar.jsx`
- `src/components/NotificationBell.jsx`
- `src/components/MapLocation.jsx`

---

## ✨ Next Steps

1. **Start Application**: `npm run dev:with-mock`
2. **Test Features**: Use scenarios above
3. **Explore Code**: Understand component structure
4. **Customize**: Change colors, logo, add features
5. **Connect Backend**: Replace mock API with real backend
6. **Deploy**: Push to production

---

## 💬 Common Questions

**Q: Can I use my own backend?**
A: Yes! Follow `BACKEND_API_GUIDE.md` and update `.env`

**Q: How do I add new features?**
A: Create new page in `src/pages/`, add route in `AppRoutes.jsx`, add API in `src/api/`

**Q: How do I change the theme?**
A: Edit `src/styles/theme.css` and `tailwind.config.js`

**Q: How do I deploy?**
A: Use `npm run build` then deploy `dist/` folder to hosting

**Q: Is authentication working?**
A: Yes! With mock API and real JWT tokens with your backend

---

## 🎉 You're All Set!

Your Smart Campus Ecosystem Frontend is ready to use!

### Start Now:
```bash
cd Smart_Campus_Ecosystem
npm run dev:with-mock
# Open http://localhost:5173
# Login with user@example.com / password123
```

Happy coding! 🚀

---

**Last Updated**: October 25, 2025
**Version**: 1.0.0
**Status**: ✅ Production Ready
