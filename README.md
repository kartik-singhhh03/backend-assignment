# Dashboard Backend

A simple Node.js + Express + MongoDB backend for a dashboard application with multiple modules including Authentication, Dashboard, Analytics, Leads, Sales, Content, and Settings.

## Installation

```bash
# Install dependencies
npm install
```

## Environment Variables

Create a `.env` file in the root directory with:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/dashboard_db
JWT_SECRET=your_secret_key
```

## Run the Server

```bash
# Production
npm start

# Development (with nodemon)
npm run dev
```

## API Routes

### Auth (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and get token |

### Dashboard (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/dashboard` | Create dashboard item |
| GET | `/api/dashboard` | Get all dashboard items |

### Analytics (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/analytics` | Create analytics item |
| GET | `/api/analytics` | Get all analytics items |

### Leads (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/leads` | Create lead |
| GET | `/api/leads` | Get all leads |

### Sales (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/sales` | Create sale |
| GET | `/api/sales` | Get all sales |

### Content (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/content` | Create content |
| GET | `/api/content` | Get all content |

### Settings (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/settings` | Create setting |
| GET | `/api/settings` | Get all settings |

## Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_token>
```

## Tech Stack

- Node.js
- Express
- MongoDB (Mongoose)
- JWT Authentication
- bcryptjs
