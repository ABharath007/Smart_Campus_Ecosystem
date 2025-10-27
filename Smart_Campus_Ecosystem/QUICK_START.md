# 🚀 Smart Campus Ecosystem - Quick Start Guide

Welcome! Your frontend is ready. Here's how to get everything running:

## ✅ Prerequisites

- ✅ Node.js installed (v16 or higher)
- ✅ npm or yarn
- ✅ Frontend already running at http://localhost:5173

## 🎯 Option 1: Quick Start with Mock API (Recommended for Testing)

This is the fastest way to test the entire application without setting up a backend.

### Step 1: Install Dependencies
```bash
cd Smart_Campus_Ecosystem
npm install --legacy-peer-deps
```

### Step 2: Start Mock API + Frontend Together
```bash
npm run dev:with-mock
```

This will start:
- **Frontend**: http://localhost:5173
- **Mock API**: http://localhost:5000

### Step 3: Test the Application

**Login with test credentials:**
- Email: `user@example.com`
- Password: `password123`

**Or login as Admin:**
- Email: `admin@example.com`
- Password: `admin123`

### Available Features in Mock API:
✅ User login & registration
✅ Events listing and registration
✅ Clubs browsing and joining
✅ Lost & Found items
✅ Feedback submission
✅ Notifications system
✅ User profile management

---

## 🎯 Option 2: Use Your Own Backend

### Step 1: Configure Environment
Create a `.env` file (already exists as `.env.example`):

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Update `localhost:5000` with your actual backend URL if different.

### Step 2: Start Frontend
```bash
cd Smart_Campus_Ecosystem
npm run dev
```

### Step 3: Start Your Backend
Follow the `BACKEND_API_GUIDE.md` for implementing the required endpoints.

---

## 📱 Testing the Frontend

### Test Cases to Try:

1. **Authentication Flow**
   - Register a new account
   - Login with credentials
   - Logout
   - Forgot password flow

2. **Dashboard**
   - View dashboard statistics
   - Check upcoming events
   - View analytics

3. **Events**
   - Browse events
   - View event details
   - Register for events
   - Create new events (admin only)

4. **Clubs**
   - Browse clubs
   - Join/leave clubs
   - View club details

5. **Lost & Found**
   - Browse lost items
   - Browse found items
   - Report lost item
   - Report found item

6. **Feedback**
   - Submit feedback
   - View all feedback
   - Rate with stars

7. **Profile**
   - View user profile
   - Edit profile
   - Access settings
   - View notifications

8. **Admin Panel**
   - View admin dashboard
   - Manage users
   - Manage events
   - Manage clubs

---

## 🐛 Troubleshooting

### Issue: "Port 5000 already in use"
```bash
# Kill process on port 5000
# On Windows PowerShell:
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process -Force

# Or use a different port by modifying mock-api-server.js
```

### Issue: "Module not found" errors
```bash
# Clean install dependencies
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Issue: "Cannot GET /api/events"
Make sure:
- Mock API server is running (`npm run mock-api`)
- `.env` file has correct `VITE_API_BASE_URL`
- Backend is accessible

### Issue: "CORS errors"
The mock API and frontend are pre-configured for CORS.
If using your own backend, ensure it has proper CORS headers.

---

## 📂 Project Structure

```
Smart_Campus_Ecosystem/
├── src/
│   ├── api/              # API service modules
│   ├── components/       # Reusable components
│   ├── layouts/         # Page layouts
│   ├── pages/           # Page components (organized by feature)
│   ├── routes/          # Routing configuration
│   ├── styles/          # CSS and Tailwind config
│   ├── utils/           # Utility functions
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/              # Static files
├── .env                 # Environment variables
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── mock-api-server.js   # Mock backend (for testing)
```

---

## 🔑 Environment Variables

Create `.env` file with:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:5000/api

# App Configuration
VITE_APP_NAME=Smart Campus Ecosystem
VITE_APP_VERSION=1.0.0

# Feature Flags
VITE_ENABLE_OFFLINE_MODE=true
VITE_ENABLE_NOTIFICATIONS=true
VITE_ENABLE_MAPS=true

# Development
VITE_DEBUG_MODE=false
```

---

## 🎨 Customization

### Change Colors
Edit `src/styles/theme.css` and `tailwind.config.js`

### Change Logo
Replace in `src/layouts/AuthLayout.jsx`:
```jsx
<span className="text-white font-bold text-2xl">SC</span>
```

### Add New Pages
1. Create file in `src/pages/YourFeature/YourPage.jsx`
2. Add route in `src/routes/AppRoutes.jsx`
3. Import and add `<Route>` element

### Add New Components
Create in `src/components/YourComponent.jsx` and import where needed.

---

## 📊 Features Implemented

### ✅ Core Features
- User Authentication (Login/Register)
- Protected Routes with role-based access
- Dashboard with statistics
- Events Management
- Clubs Management
- Lost & Found System
- Feedback Collection
- User Notifications
- User Profile Management
- Calendar View
- Admin Panel

### ✅ UI/UX
- Responsive Design (Mobile, Tablet, Desktop)
- Dark/Light Theme Support
- Modern Card-Based Layout
- Smooth Animations
- Loading States
- Error Handling
- Form Validation

### ✅ Technical
- React 18 with Hooks
- React Router v6
- Axios with interceptors
- Tailwind CSS
- Vite Build Tool
- ESLint for code quality

---

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates a `dist/` folder with optimized files.

### Deploy to Vercel/Netlify
```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo to Netlify for auto-deployment.

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [React Router Guide](https://reactrouter.com)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Axios Documentation](https://axios-http.com)
- [Vite Guide](https://vitejs.dev)

---

## 💡 Tips

1. **Use Mock API for development** - Faster feedback loop
2. **Check browser console** - For API errors and logs
3. **Use React DevTools** - Browser extension for debugging
4. **Keep `.env` secure** - Don't commit to version control
5. **Update dependencies regularly** - `npm update`

---

## 🤝 Support

If you encounter any issues:

1. Check this guide
2. Review `BACKEND_API_GUIDE.md` for API requirements
3. Check browser console for errors
4. Ensure mock API is running (if using mock)
5. Verify `.env` file configuration

---

## 🎉 You're All Set!

Your Smart Campus Ecosystem frontend is ready to use!

### Next Steps:
1. Run `npm run dev:with-mock` to start
2. Open http://localhost:5173
3. Login with `user@example.com` / `password123`
4. Explore the application
5. Or implement your own backend following `BACKEND_API_GUIDE.md`

Happy coding! 🚀
