// Mock API Server for Smart Campus Frontend
// This file simulates backend responses for testing the frontend
// File: mock-api-server.js
// Run with: node mock-api-server.js

import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Mock data storage
const mockUsers = {
  'user@example.com': {
    id: '1',
    name: 'John Doe',
    email: 'user@example.com',
    phone: '+91-9876543210',
    rollNumber: '21CSE001',
    role: 'student',
    password: 'password123',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
  },
  'admin@example.com': {
    id: '2',
    name: 'Admin User',
    email: 'admin@example.com',
    phone: '+91-9876543211',
    rollNumber: 'ADMIN001',
    role: 'admin',
    password: 'admin123',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
  }
};

const mockEvents = [
  {
    id: '1',
    title: 'Annual Tech Fest',
    description: 'Campus-wide technology festival with competitions, talks, and exhibitions',
    category: 'technology',
    date: '2025-11-15',
    time: '09:00',
    location: 'Main Auditorium',
    capacity: 500,
    registered: 150,
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
    createdBy: '1',
    status: 'upcoming'
  },
  {
    id: '2',
    title: 'Sports Day',
    description: 'Annual sports competition for all students',
    category: 'sports',
    date: '2025-11-20',
    time: '07:00',
    location: 'Sports Ground',
    capacity: 1000,
    registered: 300,
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=300&fit=crop',
    createdBy: '1',
    status: 'upcoming'
  },
  {
    id: '3',
    title: 'Freshers Welcome',
    description: 'Welcome event for new students',
    category: 'cultural',
    date: '2025-11-01',
    time: '15:00',
    location: 'Amphitheatre',
    capacity: 800,
    registered: 450,
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178f50002cbc?w=500&h=300&fit=crop',
    createdBy: '1',
    status: 'upcoming'
  }
];

const mockClubs = [
  {
    id: '1',
    name: 'Tech Club',
    description: 'For technology enthusiasts and developers',
    logo: 'https://api.dicebear.com/7.x/icons/svg?seed=tech',
    members: 120,
    events: 8,
    joinStatus: false
  },
  {
    id: '2',
    name: 'Cultural Club',
    description: 'For cultural and artistic activities',
    logo: 'https://api.dicebear.com/7.x/icons/svg?seed=cultural',
    members: 85,
    events: 12,
    joinStatus: false
  },
  {
    id: '3',
    name: 'Sports Club',
    description: 'For sports enthusiasts',
    logo: 'https://api.dicebear.com/7.x/icons/svg?seed=sports',
    members: 200,
    events: 15,
    joinStatus: false
  }
];

const mockLostFound = [
  {
    id: '1',
    type: 'lost',
    name: 'Blue Backpack',
    description: 'Dell laptop backpack with initials JD',
    category: 'bags',
    dateReported: '2025-10-20',
    location: 'Library',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop',
    contactName: 'John Doe',
    contactPhone: '+91-9876543210',
    resolved: false
  },
  {
    id: '2',
    type: 'found',
    name: 'Silver Watch',
    description: 'Found near canteen, has date engraving',
    category: 'accessories',
    dateReported: '2025-10-21',
    location: 'Cafeteria',
    imageUrl: 'https://images.unsplash.com/photo-1523170335684-f42b3ec2fae6?w=300&h=300&fit=crop',
    contactName: 'Security Office',
    contactPhone: '+91-9876543212',
    resolved: false
  }
];

const mockFeedback = [
  {
    id: '1',
    title: 'Great event organization',
    message: 'The tech fest was well organized and informative',
    category: 'event',
    rating: 5,
    createdAt: '2025-10-15',
    author: 'John Doe'
  },
  {
    id: '2',
    title: 'Canteen food quality',
    message: 'Food quality could be improved',
    category: 'food',
    rating: 3,
    createdAt: '2025-10-18',
    author: 'Jane Smith'
  }
];

const mockNotifications = [
  {
    id: '1',
    title: 'Event Reminder',
    message: 'Tech Fest starts in 1 hour',
    type: 'event',
    read: false,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'New Club Post',
    message: 'Tech Club posted a new announcement',
    type: 'update',
    read: false,
    createdAt: new Date().toISOString()
  }
];

// Helper function to generate JWT (simple version for testing)
const generateToken = (user) => {
  return `token_${user.id}_${Date.now()}`;
};

// ==================== AUTH ENDPOINTS ====================
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = mockUsers[email];

  if (!user || user.password !== password) {
    return res.status(401).json({
      error: 'INVALID_CREDENTIALS',
      message: 'Invalid email or password'
    });
  }

  const { password: _, ...userWithoutPassword } = user;
  res.json({
    token: generateToken(user),
    user: userWithoutPassword
  });
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, phone, rollNumber, password } = req.body;

  if (mockUsers[email]) {
    return res.status(400).json({
      error: 'USER_EXISTS',
      message: 'User already exists'
    });
  }

  const newUser = {
    id: String(Object.keys(mockUsers).length + 1),
    name,
    email,
    phone,
    rollNumber,
    role: 'student',
    password,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
  };

  mockUsers[email] = newUser;
  const { password: _, ...userWithoutPassword } = newUser;

  res.status(201).json({
    token: generateToken(newUser),
    user: userWithoutPassword
  });
});

app.post('/api/auth/forgot-password', (req, res) => {
  const { email } = req.body;

  if (!mockUsers[email]) {
    // For security, don't reveal if email exists
    return res.json({
      message: 'If this email exists, a reset link has been sent'
    });
  }

  res.json({
    message: 'Reset link sent to email'
  });
});

app.get('/api/auth/me', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({
      error: 'NO_TOKEN',
      message: 'No authorization token'
    });
  }

  // Mock user for testing
  res.json(mockUsers['user@example.com']);
});

// ==================== EVENTS ENDPOINTS ====================
app.get('/api/events', (req, res) => {
  const { search, category, page = 1, limit = 10 } = req.query;

  let filtered = mockEvents;

  if (search) {
    filtered = filtered.filter(e =>
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (category) {
    filtered = filtered.filter(e => e.category === category);
  }

  res.json({
    events: filtered,
    total: filtered.length,
    page: parseInt(page),
    limit: parseInt(limit)
  });
});

app.get('/api/events/:eventId', (req, res) => {
  const event = mockEvents.find(e => e.id === req.params.eventId);
  if (!event) {
    return res.status(404).json({
      error: 'NOT_FOUND',
      message: 'Event not found'
    });
  }
  res.json(event);
});

app.post('/api/events', (req, res) => {
  const newEvent = {
    id: String(mockEvents.length + 1),
    ...req.body,
    registered: 0,
    status: 'upcoming',
    createdBy: '1'
  };
  mockEvents.push(newEvent);
  res.status(201).json(newEvent);
});

app.post('/api/events/:eventId/register', (req, res) => {
  const event = mockEvents.find(e => e.id === req.params.eventId);
  if (!event) {
    return res.status(404).json({
      error: 'NOT_FOUND',
      message: 'Event not found'
    });
  }
  event.registered += 1;
  res.json({
    message: 'Registered for event successfully',
    event
  });
});

// ==================== CLUBS ENDPOINTS ====================
app.get('/api/clubs', (req, res) => {
  const { search, page = 1, limit = 10 } = req.query;

  let filtered = mockClubs;

  if (search) {
    filtered = filtered.filter(c =>
      c.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json({
    clubs: filtered,
    total: filtered.length,
    page: parseInt(page),
    limit: parseInt(limit)
  });
});

app.get('/api/clubs/:clubId', (req, res) => {
  const club = mockClubs.find(c => c.id === req.params.clubId);
  if (!club) {
    return res.status(404).json({
      error: 'NOT_FOUND',
      message: 'Club not found'
    });
  }
  res.json({
    ...club,
    members: ['John Doe', 'Jane Smith', 'Bob Wilson']
  });
});

app.post('/api/clubs/:clubId/join', (req, res) => {
  const club = mockClubs.find(c => c.id === req.params.clubId);
  if (!club) {
    return res.status(404).json({
      error: 'NOT_FOUND',
      message: 'Club not found'
    });
  }
  club.members += 1;
  club.joinStatus = true;
  res.json({
    message: 'Joined club successfully',
    club
  });
});

app.post('/api/clubs/:clubId/leave', (req, res) => {
  const club = mockClubs.find(c => c.id === req.params.clubId);
  if (!club) {
    return res.status(404).json({
      error: 'NOT_FOUND',
      message: 'Club not found'
    });
  }
  club.members = Math.max(0, club.members - 1);
  club.joinStatus = false;
  res.json({
    message: 'Left club successfully',
    club
  });
});

// ==================== LOST & FOUND ENDPOINTS ====================
app.get('/api/lost-found', (req, res) => {
  const { type, category, search, page = 1 } = req.query;

  let filtered = mockLostFound;

  if (type && type !== 'all') {
    filtered = filtered.filter(item => item.type === type);
  }

  if (category) {
    filtered = filtered.filter(item => item.category === category);
  }

  if (search) {
    filtered = filtered.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json({
    items: filtered,
    total: filtered.length,
    page: parseInt(page)
  });
});

app.post('/api/lost-found', (req, res) => {
  const newItem = {
    id: String(mockLostFound.length + 1),
    ...req.body,
    resolved: false
  };
  mockLostFound.push(newItem);
  res.status(201).json(newItem);
});

// ==================== FEEDBACK ENDPOINTS ====================
app.get('/api/feedback', (req, res) => {
  res.json({
    feedback: mockFeedback,
    total: mockFeedback.length
  });
});

app.post('/api/feedback', (req, res) => {
  const newFeedback = {
    id: String(mockFeedback.length + 1),
    ...req.body,
    createdAt: new Date().toISOString(),
    author: 'Current User'
  };
  mockFeedback.push(newFeedback);
  res.status(201).json(newFeedback);
});

// ==================== NOTIFICATIONS ENDPOINTS ====================
app.get('/api/notifications', (req, res) => {
  res.json({
    notifications: mockNotifications,
    total: mockNotifications.length
  });
});

app.put('/api/notifications/:notifId/read', (req, res) => {
  const notif = mockNotifications.find(n => n.id === req.params.notifId);
  if (!notif) {
    return res.status(404).json({
      error: 'NOT_FOUND',
      message: 'Notification not found'
    });
  }
  notif.read = true;
  res.json(notif);
});

app.put('/api/notifications/mark-all-read', (req, res) => {
  mockNotifications.forEach(n => n.read = true);
  res.json({
    message: 'All notifications marked as read'
  });
});

// ==================== ERROR HANDLING ====================
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'SERVER_ERROR',
    message: 'Internal server error'
  });
});

app.listen(PORT, () => {
  console.log(`\n✨ Mock API Server running at http://localhost:${PORT}`);
  console.log('\n📝 Test Credentials:');
  console.log('  Email: user@example.com');
  console.log('  Password: password123');
  console.log('\n👨‍💼 Admin Credentials:');
  console.log('  Email: admin@example.com');
  console.log('  Password: admin123');
  console.log('\n💡 Tip: Use these credentials to test the frontend');
});
