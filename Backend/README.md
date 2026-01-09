# IDMS Backend - Setup Instructions

## Prerequisites
- Python 3.8+
- Firebase Project
- n8n instance (optional)
- Gemini API Key (optional)

## Setup Steps

### 1. Install Dependencies
```bash
cd Backend
pip install -r requirements.txt
```

### 2. Configure Firebase
1. Go to Firebase Console → Project Settings → Service Accounts
2. Click "Generate New Private Key"
3. Save the JSON file as `firebase_service_account.json` in the Backend directory

### 3. Configure Environment Variables
Copy `.env` file and update the values:

```bash
# Security
SECRET_KEY=your_super_secure_secret_key_change_in_production

# Firebase
FIREBASE_CREDENTIALS_PATH=firebase_service_account.json

# n8n Automation (optional)
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/
N8N_API_KEY=optional_n8n_api_key

# Gemini AI (optional)
GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Run the Server
```bash
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`
API Documentation: `http://localhost:8000/docs`

## Project Structure
```
Backend/
├── app/
│   ├── core/           # Core utilities (security, config, firebase)
│   ├── Auth/           # Authentication routes
│   ├── Register/       # User registration
│   ├── Dashboard/      # Dashboard metrics
│   ├── Cases/          # Case management
│   ├── Analytics/      # Analytics & AI predictions
│   ├── Profile/        # User profile
│   ├── Settings/       # Settings
│   ├── DCAPortal/      # DCA Portal
│   ├── SLAMonitoring/  # SLA monitoring
│   └── main.py         # FastAPI application
├── requirements.txt
├── .env
└── firebase_service_account.json
```

## Key Features
- **Argon2 Password Hashing**: Secure password storage
- **JWT Authentication**: Stateless authentication with RBAC
- **Firebase Firestore**: NoSQL database for cases and users
- **Gemini AI Integration**: AI-powered recovery predictions
- **n8n Workflows**: Automation triggers for case events
- **CORS Enabled**: Frontend integration ready

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/register` - User registration

### Cases
- `GET /api/cases/` - List all cases
- `POST /api/cases/` - Create new case
- `PUT /api/cases/{id}` - Update case

### Dashboard
- `GET /api/dashboard/metrics` - Get dashboard metrics

### Analytics
- `GET /api/analytics/overview` - Analytics overview
- `POST /api/analytics/prediction/{case_id}` - AI recovery prediction

### Profile
- `GET /api/profile/{uid}` - Get user profile

## Security Notes
- Always use strong SECRET_KEY in production
- Never commit `firebase_service_account.json` to version control
- Keep `.env` file secure and out of git
- Use HTTPS in production
