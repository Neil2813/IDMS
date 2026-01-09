# IDMS Frontend - Setup Instructions

## Prerequisites
- Node.js 16+
- npm or yarn

## Setup Steps

### 1. Install Dependencies
```bash
cd Frontend
npm install
```

### 2. Configure API Endpoint
The frontend is configured to connect to `http://localhost:8000/api` by default.
If your backend is running on a different URL, update `src/services/api.ts`:

```typescript
const API_URL = 'http://localhost:8000/api';
```

### 3. Run Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 4. Build for Production
```bash
npm run build
```

## Project Structure
```
Frontend/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── ui/         # Base UI components (buttons, inputs, etc.)
│   │   ├── layout/     # Layout components (sidebar, navbar)
│   │   ├── dashboard/  # Dashboard-specific components
│   │   ├── cases/      # Case management components
│   │   ├── sla/        # SLA monitoring components
│   │   └── dca-portal/ # DCA portal components
│   ├── pages/          # Page components
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Cases.tsx
│   │   ├── Analytics.tsx
│   │   ├── Profile.tsx
│   │   ├── Settings.tsx
│   │   ├── SLAMonitoring.tsx
│   │   └── DCAPortal.tsx
│   ├── services/       # API service layer
│   │   └── api.ts
│   ├── App.tsx
│   └── main.tsx
├── public/
├── package.json
└── vite.config.ts
```

## Key Features

### Design System
- **Glassmorphism**: Modern glass-effect UI
- **Dark Mode**: Sleek dark theme
- **Responsive**: Mobile, tablet, and desktop support
- **Animations**: Smooth transitions and micro-interactions

### Authentication
- JWT token management
- Role-based access control
- Protected routes
- Session persistence

### Dashboard
- Real-time metrics
- Interactive charts (Recharts)
- Recent activity feed
- Performance indicators

### Case Management
- Case listing with filters
- Bulk operations
- Case details sidebar
- Priority and SLA indicators

### Analytics
- Custom report builder
- Performance insights
- Data visualization
- Export functionality

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **React Router** - Routing
- **Lucide React** - Icons

## Environment Variables

Create a `.env` file if needed:
```
VITE_API_URL=http://localhost:8000/api
```

## Authentication Flow

1. User logs in via `/login`
2. Backend returns JWT access token
3. Token stored in localStorage
4. Token automatically attached to all API requests
5. Protected routes check for valid token

## API Integration

All API calls are centralized in `src/services/api.ts`:

```typescript
import { authApi, casesApi, dashboardApi } from '@/services/api';

// Login
const response = await authApi.login(email, password);

// Get cases
const cases = await casesApi.getAll();

// Get dashboard metrics
const metrics = await dashboardApi.getMetrics();
```

## Deployment

### Build
```bash
npm run build
```

### Deploy to Vercel/Netlify
The `dist` folder contains the production build ready for deployment.

## Notes

- All mock data has been removed and replaced with API calls
- Loading states implemented for all data fetching
- Error handling included for failed API requests
- Token refresh logic can be added in `api.ts` interceptors
