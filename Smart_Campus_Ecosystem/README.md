# Smart Campus Frontend

A comprehensive React-based frontend application for the Smart Campus Ecosystem. This platform connects students, events, clubs, and campus community members in one unified interface.

## 🚀 Features

- **Authentication**: Secure login, registration, and password recovery
- **Dashboard**: Personal dashboard with statistics and upcoming events
- **Events Management**: Browse, create, register, and manage campus events
- **Clubs**: Discover, join, and manage campus clubs
- **Lost & Found**: Report and browse lost/found items
- **Feedback**: Submit and view campus feedback
- **Calendar**: Interactive calendar with event management
- **Notifications**: Real-time notifications for campus updates
- **User Profile**: Manage your profile and settings
- **Admin Panel**: Administrative features for campus managers
- **Offline Support**: Basic offline functionality with cached data

## 📁 Project Structure

```
src/
├── api/                    # API service modules
│   ├── axiosConfig.js     # Axios configuration with interceptors
│   ├── authService.js
│   ├── eventService.js
│   ├── clubService.js
│   ├── lostFoundService.js
│   ├── feedbackService.js
│   └── notificationService.js
│
├── components/            # Reusable components
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── Footer.jsx
│   ├── Card.jsx
│   ├── Loader.jsx
│   ├── SearchBar.jsx
│   ├── NotificationBell.jsx
│   ├── ProtectedRoute.jsx
│   └── MapLocation.jsx
│
├── layouts/               # Page layouts
│   ├── MainLayout.jsx
│   └── AuthLayout.jsx
│
├── pages/                 # Page components
│   ├── Auth/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── ForgotPassword.jsx
│   ├── Dashboard/
│   │   ├── DashboardHome.jsx
│   │   └── Analytics.jsx
│   ├── Events/
│   │   ├── EventsList.jsx
│   │   ├── EventDetails.jsx
│   │   └── AddEvent.jsx
│   ├── LostFound/
│   │   ├── LostFoundList.jsx
│   │   ├── ReportLost.jsx
│   │   └── ReportFound.jsx
│   ├── Clubs/
│   │   ├── ClubsList.jsx
│   │   └── ClubDetails.jsx
│   ├── Feedback/
│   │   ├── FeedbackForm.jsx
│   │   └── FeedbackList.jsx
│   ├── Profile/
│   │   ├── UserProfile.jsx
│   │   ├── EditProfile.jsx
│   │   └── Settings.jsx
│   ├── Calendar/
│   │   ├── CalendarView.jsx
│   │   └── SharedEvents.jsx
│   ├── Notifications/
│   │   └── NotificationPage.jsx
│   ├── Admin/
│   │   ├── AdminDashboard.jsx
│   │   ├── ManageUsers.jsx
│   │   ├── ManageEvents.jsx
│   │   └── ManageClubs.jsx
│   └── Offline/
│       └── OfflineSupport.jsx
│
├── routes/
│   └── AppRoutes.jsx     # Route definitions
│
├── styles/
│   ├── globals.css       # Global styles
│   ├── theme.css         # Theme variables
│   └── tailwind config
│
├── utils/
│   ├── constants.js      # Application constants
│   ├── helpers.js        # Helper functions
│   └── localStorage.js   # Local storage utilities
│
├── App.jsx               # Main app component
└── main.jsx              # Entry point
```

## 🛠️ Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-campus-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   VITE_APP_NAME=Smart Campus
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

## 📦 Dependencies

### Core Libraries
- **react**: ^19.1.1
- **react-dom**: ^19.1.1
- **react-router-dom**: ^6.20.0

### API & HTTP
- **axios**: ^1.6.2

### UI & Icons
- **react-icons**: ^4.12.0
- **tailwindcss**: ^3.3.6

### Utilities
- **date-fns**: ^2.30.0

### Maps
- **leaflet**: ^1.9.4
- **react-leaflet**: ^4.2.1

## 🎨 Styling

The project uses:
- **Tailwind CSS** for utility-first styling
- **CSS Modules** for component-specific styles
- **Global CSS** for reusable styles

All color schemes and themes are defined in `src/styles/theme.css`.

## 🔐 Authentication

### Login Flow
1. User enters credentials on login page
2. API validates and returns JWT token
3. Token stored in localStorage
4. User redirected to dashboard
5. Protected routes check for token

### Protected Routes
Routes are protected using the `ProtectedRoute` component which checks:
- Token presence in localStorage
- User role/permissions (for admin routes)

## 🌐 API Integration

All API calls are made through service modules in `src/api/`:

```javascript
import eventService from '../api/eventService';

// Usage
const events = await eventService.getAllEvents();
const event = await eventService.getEventById(eventId);
```

### Axios Configuration
- Base URL from environment variables
- Automatic token injection in headers
- Automatic logout on 401 responses
- Request/Response interceptors

## 📱 Responsive Design

The application is fully responsive:
- Mobile-first design approach
- Tailwind breakpoints: sm, md, lg, xl, 2xl
- Mobile navigation with hamburger menu
- Touch-friendly UI components

## 🚀 Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

## 📋 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Configuration

### Vite Configuration
See `vite.config.js` for Vite settings.

### Tailwind Configuration
See `tailwind.config.js` for Tailwind customization.

## 🐛 Common Issues

### CORS Errors
- Ensure backend is running on correct port
- Check `VITE_API_BASE_URL` environment variable
- Verify backend CORS settings

### Token Expiration
- Tokens expire after configured time
- App automatically logs out on 401 response
- Redirect to login page

### Offline Mode
- Cached data is automatically stored
- Basic functionality available offline
- Data syncs when connection restored

## 📊 Performance

- Lazy loading for routes
- Component code splitting
- Image optimization
- Caching strategies

## 🔄 Version History

- **v1.0.0** - Initial release with core features

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Commit with descriptive messages
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is part of the Smart Campus Ecosystem.

## 📧 Support

For issues or questions, contact the development team.

## 🎯 Roadmap

- [ ] Real-time chat/messaging
- [ ] Video streaming for events
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] PWA support
- [ ] Integration with social media
- [ ] AI-powered recommendations

## ✨ Acknowledgments

Built with React, Tailwind CSS, and modern web technologies.
