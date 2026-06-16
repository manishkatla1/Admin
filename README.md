# Login System — Django + React

A full-stack login & registration system with Django REST Framework backend and React frontend.

---

## Features

- User Login (username + password)
- User Registration (username, email, name, password)
- Dashboard page after login
- SQLite database (zero config)
- CORS configured for local development

---

## Project Structure

```
project/
├── backend/              ← Django REST API
│   ├── manage.py
│   ├── requirements.txt
│   ├── backend/
│   │   ├── settings.py
│   │   └── urls.py
│   └── accounts/
│       ├── views.py      ← Login & Register API
│       └── urls.py
└── frontend/             ← React App
    ├── package.json
    └── src/
        ├── App.js        ← Page routing
        ├── Login.js      ← Login form
        ├── Register.js   ← Register form
        └── Dashboard.js  ← After login
```

---

## Setup Instructions

### 1. Backend (Django)

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate       # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# (Optional) Create admin user for testing
python manage.py createsuperuser

# Start server
python manage.py runserver
```

Backend runs at: http://localhost:8000

### 2. Frontend (React)

```bash
cd frontend

# Install dependencies
npm install

# Start React app
npm start
```

Frontend runs at: http://localhost:3000

---

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/accounts/login/ | Login user |
| POST | /api/accounts/register/ | Register new user |

### Login Request
```json
POST /api/accounts/login/
{
  "username": "john",
  "password": "secret123"
}
```

### Register Request
```json
POST /api/accounts/register/
{
  "username": "john",
  "password": "secret123",
  "email": "john@example.com",
  "first_name": "John",
  "last_name": "Doe"
}
```

---

## Admin Panel

Visit http://localhost:8000/admin after creating a superuser to manage users directly.

---

## Database

SQLite is used by default (`backend/db.sqlite3`). To switch to PostgreSQL:

```python
# In backend/settings.py
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'mydb',
        'USER': 'myuser',
        'PASSWORD': 'mypassword',
        'HOST': 'localhost',
        'PORT': '5432',
    }
}
```

Then: `pip install psycopg2-binary`
