# Data Visualization Backend API

A Fastify-based backend server providing data for the React Data Visualization Dashboard.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:3001`

## API Endpoints

### Health Check
- `GET /` - Main health check
- `GET /api/health` - API health status

### Chart Data Endpoints
- `GET /api/chart-data/bar` - Bar chart data (Quarterly Department Performance)
- `GET /api/chart-data/line` - Line chart data (Monthly Trends Analysis)
- `GET /api/chart-data/pie` - Pie chart data (Product Category Distribution)

### User Management
- `GET /api/users` - Get all users
- `POST /api/users` - Create a new user
- `GET /api/users/:id` - Get user by ID

## Sample Responses

### Bar Chart Data
```json
[
  { "department": "Sales", "Q1": 8400, "Q2": 8700, "Q3": 8900, "Q4": 9200 },
  { "department": "Marketing", "Q1": 5400, "Q2": 6100, "Q3": 6800, "Q4": 7200 }
  // ... more departments
]
```

### Line Chart Data
```json
[
  { "month": "Jan", "sales": 4000, "revenue": 2400, "customers": 240 },
  { "month": "Feb", "sales": 3000, "revenue": 1398, "customers": 221 }
  // ... more months
]
```

### Pie Chart Data
```json
[
  { "name": "Electronics", "value": 35, "sales": 42000, "color": "#0088FE" },
  { "name": "Clothing", "value": 25, "sales": 30000, "color": "#00C49F" }
  // ... more categories
]
```

## Features

- ✅ CORS enabled for frontend integration
- ✅ Rate limiting (100 requests/minute)
- ✅ Security headers with Helmet
- ✅ Request logging
- ✅ Environment configuration
- ✅ Graceful shutdown handling

## Environment Variables

Create a `.env` file:
```
PORT=3001
NODE_ENV=development
HOST=0.0.0.0
```

## Testing the API

You can test the endpoints using curl:

```bash
# Health check
curl http://localhost:3001

# Get bar chart data
curl http://localhost:3001/api/chart-data/bar

# Get line chart data
curl http://localhost:3001/api/chart-data/line

# Get pie chart data
curl http://localhost:3001/api/chart-data/pie
```