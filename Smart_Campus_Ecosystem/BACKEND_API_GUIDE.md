# Backend API Setup Guide

## Required API Endpoints

Your Smart Campus Frontend expects the following API endpoints. Implement these in your backend:

### 1. Authentication Endpoints (`/api/auth`)

#### POST `/api/auth/login`
```json
Request:
{
  "email": "user@example.com",
  "password": "password123"
}

Response (200):
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "user@example.com",
    "phone": "+91-9876543210",
    "rollNumber": "21CSE001",
    "role": "student",
    "avatar": "https://api.example.com/avatars/user.jpg"
  }
}
```

#### POST `/api/auth/register`
```json
Request:
{
  "name": "John Doe",
  "email": "user@example.com",
  "phone": "+91-9876543210",
  "rollNumber": "21CSE001",
  "password": "password123"
}

Response (201):
{
  "token": "jwt_token_here",
  "user": { ... }
}
```

#### POST `/api/auth/forgot-password`
```json
Request:
{
  "email": "user@example.com"
}

Response (200):
{
  "message": "Reset link sent to email"
}
```

#### POST `/api/auth/reset-password`
```json
Request:
{
  "token": "reset_token",
  "newPassword": "newpassword123"
}

Response (200):
{
  "message": "Password reset successful"
}
```

#### GET `/api/auth/me`
Headers: `Authorization: Bearer {token}`

Response (200):
```json
{
  "id": "user_id",
  "name": "John Doe",
  "email": "user@example.com",
  "phone": "+91-9876543210",
  "rollNumber": "21CSE001",
  "role": "student"
}
```

---

### 2. Events Endpoints (`/api/events`)

#### GET `/api/events`
Query params: `?search=&category=&page=1&limit=10`

Response (200):
```json
{
  "events": [
    {
      "id": "event_id",
      "title": "Annual Tech Fest",
      "description": "Campus technology festival",
      "category": "technology",
      "date": "2025-11-15",
      "time": "09:00",
      "location": "Main Auditorium",
      "capacity": 500,
      "registered": 150,
      "imageUrl": "https://...",
      "createdBy": "user_id",
      "status": "upcoming"
    }
  ],
  "total": 45,
  "page": 1,
  "limit": 10
}
```

#### GET `/api/events/:eventId`
Response (200): Single event object

#### POST `/api/events`
Headers: `Authorization: Bearer {token}`
```json
Request:
{
  "title": "Event Title",
  "description": "Event description",
  "category": "technology",
  "date": "2025-11-15",
  "time": "09:00",
  "location": "Venue",
  "capacity": 500,
  "imageUrl": "https://..."
}

Response (201): Created event object
```

#### PUT `/api/events/:eventId`
Same request/response as POST

#### DELETE `/api/events/:eventId`
Response (200): `{ "message": "Event deleted" }`

#### POST `/api/events/:eventId/register`
Headers: `Authorization: Bearer {token}`

Response (200):
```json
{
  "message": "Registered for event",
  "event": { ... }
}
```

---

### 3. Clubs Endpoints (`/api/clubs`)

#### GET `/api/clubs`
Query params: `?search=&page=1&limit=10`

Response (200):
```json
{
  "clubs": [
    {
      "id": "club_id",
      "name": "Tech Club",
      "description": "Technology enthusiasts club",
      "logo": "https://...",
      "members": 120,
      "events": 5,
      "joinStatus": false
    }
  ],
  "total": 25
}
```

#### GET `/api/clubs/:clubId`
Response (200): Single club object with members list

#### POST `/api/clubs/:clubId/join`
Headers: `Authorization: Bearer {token}`

Response (200): `{ "message": "Joined club successfully" }`

#### POST `/api/clubs/:clubId/leave`
Headers: `Authorization: Bearer {token}`

Response (200): `{ "message": "Left club successfully" }`

---

### 4. Lost & Found Endpoints (`/api/lost-found`)

#### GET `/api/lost-found`
Query params: `?type=all|lost|found&category=&search=&page=1`

Response (200):
```json
{
  "items": [
    {
      "id": "item_id",
      "type": "lost",
      "name": "Blue Backpack",
      "description": "Dell laptop backpack with initials",
      "category": "bags",
      "dateReported": "2025-10-20",
      "location": "Library",
      "imageUrl": "https://...",
      "contactName": "John Doe",
      "contactPhone": "+91-9876543210",
      "resolved": false
    }
  ]
}
```

#### POST `/api/lost-found`
Headers: `Authorization: Bearer {token}`
```json
Request:
{
  "type": "lost|found",
  "name": "Item name",
  "description": "Description",
  "category": "bags|electronics|documents|clothing|other",
  "dateReported": "2025-10-20",
  "location": "Location found/lost",
  "imageUrl": "https://..."
}

Response (201): Created item object
```

---

### 5. Feedback Endpoints (`/api/feedback`)

#### GET `/api/feedback`
Response (200):
```json
{
  "feedback": [
    {
      "id": "feedback_id",
      "title": "Great event",
      "message": "The event was well organized",
      "category": "event",
      "rating": 5,
      "createdAt": "2025-10-20",
      "author": "John Doe"
    }
  ]
}
```

#### POST `/api/feedback`
Headers: `Authorization: Bearer {token}`
```json
Request:
{
  "title": "Feedback title",
  "message": "Detailed feedback",
  "category": "event|infrastructure|food|management",
  "rating": 5
}

Response (201): Created feedback object
```

---

### 6. Notifications Endpoints (`/api/notifications`)

#### GET `/api/notifications`
Headers: `Authorization: Bearer {token}`

Response (200):
```json
{
  "notifications": [
    {
      "id": "notif_id",
      "title": "Event reminder",
      "message": "Tech Fest starts in 1 hour",
      "type": "event|system|update",
      "read": false,
      "createdAt": "2025-10-25T10:30:00"
    }
  ]
}
```

#### PUT `/api/notifications/:notifId/read`
Headers: `Authorization: Bearer {token}`

Response (200): Updated notification object

#### PUT `/api/notifications/mark-all-read`
Headers: `Authorization: Bearer {token}`

Response (200): `{ "message": "All notifications marked as read" }`

---

## Authentication

All protected endpoints require:
```
Authorization: Bearer {jwt_token}
```

Token should be obtained from login/register endpoints.

---

## Error Responses

All endpoints should return errors in this format:

```json
{
  "error": "error_code",
  "message": "Human readable error message",
  "statusCode": 400
}
```

Common status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

---

## CORS Configuration

Enable CORS for `http://localhost:5173` in development:

```
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

---

## Testing the Frontend Without Backend

If you don't have a backend yet, use the mock API setup (see MOCK_API_SETUP.md).
