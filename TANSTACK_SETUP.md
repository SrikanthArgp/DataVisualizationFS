# TanStack Query & Table Implementation Setup

## Required Package Installation

Run the following command in your intro_project directory to install the required packages:

```bash
npm install @tanstack/react-query @tanstack/react-table @tanstack/react-query-devtools
```

## Package Details

- **@tanstack/react-query**: Powerful data synchronization for React
- **@tanstack/react-table**: Headless table library for React
- **@tanstack/react-query-devtools**: Development tools for React Query

## Features Implemented

### TanStack Query Integration
- ✅ Query client setup with caching and error handling
- ✅ Custom hooks for all API calls
- ✅ Real-time data updates
- ✅ Loading states and error handling
- ✅ Dev tools for debugging

### TanStack Table Features
- ✅ Server-side pagination
- ✅ Server-side sorting
- ✅ Server-side filtering
- ✅ Global search
- ✅ Department & status filters
- ✅ Responsive design
- ✅ Loading indicators

### Table Style Options
1. **TanStack Table** (Default)
   - Modern implementation with TanStack Query
   - Server-side operations
   - Real-time updates
   - Advanced filtering

2. **Comprehensive Custom Table**
   - Client-side operations
   - Bulk actions
   - Row selection
   - No additional dependencies

## Quick Start

1. Install packages:
   ```bash
   npm install @tanstack/react-query @tanstack/react-table @tanstack/react-query-devtools
   ```

2. Start backend:
   ```bash
   cd fastify-be
   npm run dev
   ```

3. Start frontend:
   ```bash
   cd intro_project
   npm run dev
   ```

4. Navigate to the "Data Table" tab to see both table implementations

## API Endpoints Enhanced

- `GET /api/users` - Simple user list
- `GET /api/users/paginated` - Server-side pagination with filters
  - Query params: page, limit, search, sortBy, sortOrder, department, status

## Key Benefits

- 🚀 **Performance**: TanStack Query caching reduces API calls
- 🔄 **Real-time**: Automatic background updates
- 🛠️ **Developer Experience**: React Query DevTools for debugging
- 📊 **Scalability**: Server-side operations handle large datasets
- 🎨 **Flexibility**: Multiple table implementation options