import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import ProtectedRoute from '../components/ProtectedRoute';
import { AuthProvider, AuthContext } from '../context/AuthContext';
import Loader from '../components/Loader';

// Auth Pages
import RoleSelection from '../pages/Auth/RoleSelection';
import Login from '../pages/Auth/Login';
import StudentLogin from '../pages/Auth/StudentLogin';
import FacultyLogin from '../pages/Auth/FacultyLogin';
import AdminLogin from '../pages/Auth/AdminLogin';
import Register from '../pages/Auth/Register';
import ForgotPassword from '../pages/Auth/ForgotPassword';

// Dashboard
import DashboardHome from '../pages/Dashboard/DashboardHome';
import Analytics from '../pages/Dashboard/Analytics';

// Events
import EventsList from '../pages/Events/EventsList';
import EventDetails from '../pages/Events/EventDetails';
import AddEvent from '../pages/Events/AddEvent';
import EditEvent from '../pages/Events/EditEvent';

// Lost & Found
import LostFoundList from '../pages/LostFound/LostFoundList';
import ReportLost from '../pages/LostFound/ReportLost';
import ReportFound from '../pages/LostFound/ReportFound';

// Clubs
import ClubsList from '../pages/Clubs/ClubsList';
import ClubDetails from '../pages/Clubs/ClubDetails';
import CreateClub from '../pages/Clubs/CreateClub';

// Feedback
import FeedbackForm from '../pages/Feedback/FeedbackForm';
import FeedbackList from '../pages/Feedback/FeedbackList';

// Profile
import UserProfile from '../pages/Profile/UserProfile';
import EditProfile from '../pages/Profile/EditProfile';
import Settings from '../pages/Profile/Settings';

// Calendar
import CalendarView from '../pages/Calendar/CalendarView';
import SharedEvents from '../pages/Calendar/SharedEvents';

// Notifications
import NotificationPage from '../pages/Notifications/NotificationPage';

// Admin
import AdminDashboard from '../pages/Admin/AdminDashboard';
import ManageUsers from '../pages/Admin/ManageUsers';
import ManageEvents from '../pages/Admin/ManageEvents';
import ManageClubs from '../pages/Admin/ManageClubs';

// Offline
import OfflineSupport from '../pages/Offline/OfflineSupport';

// Root Redirect Component
function RootRedirect() {
  const { token, user, loading } = useContext(AuthContext);

  if (loading) {
    return <Loader fullScreen message="Loading..." />;
  }

  if (!token) {
    return <Navigate to="/role-selection" replace />;
  }

  // Redirect authenticated users to their appropriate dashboard
  if (user?.role === 'admin') {
    return <Navigate to="/admin" replace />;
  }

  return <Navigate to="/dashboard" replace />;
}

export default function AppRoutes() {
  return (
    <AuthProvider>
      <Routes>
      {/* Role Selection & Auth Routes */}
      <Route path="/role-selection" element={<RoleSelection />} />
      <Route path="/login" element={<Login />} />
      <Route path="/login/student" element={<StudentLogin />} />
      <Route path="/login/faculty" element={<FacultyLogin />} />
      <Route path="/login/admin" element={<AdminLogin />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardHome />
          </ProtectedRoute>
        }
      />
      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <Analytics />
          </ProtectedRoute>
        }
      />

      {/* Events Routes */}
      <Route
        path="/events"
        element={
          <ProtectedRoute>
            <EventsList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/events/:eventId"
        element={
          <ProtectedRoute>
            <EventDetails />
          </ProtectedRoute>
        }
      />
      <Route
        path="/events/add"
        element={
          <ProtectedRoute>
            <AddEvent />
          </ProtectedRoute>
        }
      />
      <Route
        path="/events/edit/:eventId"
        element={
          <ProtectedRoute>
            <EditEvent />
          </ProtectedRoute>
        }
      />

      {/* Lost & Found Routes */}
      <Route
        path="/lost-found"
        element={
          <ProtectedRoute>
            <LostFoundList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/lost-found/report-lost"
        element={
          <ProtectedRoute>
            <ReportLost />
          </ProtectedRoute>
        }
      />
      <Route
        path="/lost-found/report-found"
        element={
          <ProtectedRoute>
            <ReportFound />
          </ProtectedRoute>
        }
      />

      {/* Clubs Routes */}
      <Route
        path="/clubs"
        element={
          <ProtectedRoute>
            <ClubsList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/clubs/create"
        element={
          <ProtectedRoute>
            <CreateClub />
          </ProtectedRoute>
        }
      />
      <Route
        path="/clubs/:clubId"
        element={
          <ProtectedRoute>
            <ClubDetails />
          </ProtectedRoute>
        }
      />

      {/* Feedback Routes */}
      <Route
        path="/feedback"
        element={
          <ProtectedRoute>
            <FeedbackForm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/feedback/list"
        element={
          <ProtectedRoute>
            <FeedbackList />
          </ProtectedRoute>
        }
      />

      {/* Profile Routes */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <UserProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile/edit"
        element={
          <ProtectedRoute>
            <EditProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />

      {/* Calendar Routes */}
      <Route
        path="/calendar"
        element={
          <ProtectedRoute>
            <CalendarView />
          </ProtectedRoute>
        }
      />
      <Route
        path="/calendar/shared"
        element={
          <ProtectedRoute>
            <SharedEvents />
          </ProtectedRoute>
        }
      />

      {/* Notifications Routes */}
      <Route
        path="/notifications"
        element={
          <ProtectedRoute>
            <NotificationPage />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute requiredRole="admin">
            <ManageUsers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/events"
        element={
          <ProtectedRoute requiredRole="admin">
            <ManageEvents />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/clubs"
        element={
          <ProtectedRoute requiredRole="admin">
            <ManageClubs />
          </ProtectedRoute>
        }
      />

      {/* Offline Routes */}
      <Route path="/offline" element={<OfflineSupport />} />

      {/* Root Route - Redirect based on auth status */}
      <Route path="/" element={<RootRedirect />} />

      {/* Catch-all for undefined routes */}
      <Route path="*" element={<Navigate to="/role-selection" replace />} />
      </Routes>
    </AuthProvider>
  );
}
