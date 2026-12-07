# AutoVista — Car Dealership Reviews

- **Repository name:** `autovista-dealership-reviews`
- **Project name:** AutoVista — Car Dealership Reviews
- **Course:** IBM Skills Network Full Stack Application Development Capstone Project

## Overview

AutoVista is a full-stack car-dealership application built with Django and React. Visitors can browse dealerships, filter them by state, and read dealer reviews. Registered users can sign in and submit reviews with vehicle information. The backend integrates dealership data and review sentiment analysis services.

## Technology stack

- **Frontend:** React, HTML5, and CSS3
- **Backend:** Python and Django
- **Authentication:** Django session authentication and CSRF protection
- **Application data:** Django ORM for users, car makes, and car models
- **External services:** Dealership/review API and sentiment analysis API
- **Automation:** GitHub Actions

## Project layout

```text
server/
  manage.py
  requirements.txt
  djangoapp/
  frontend/
    package.json
    static/
      About.html
      Contact.html
    src/
      components/
        Register/
          Register.jsx
```

## Local development

Run these commands from the repository root:

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r server/requirements.txt
cd server
python manage.py migrate
python manage.py createsuperuser
cd frontend
npm install
npm run build
cd ..
python manage.py runserver 0.0.0.0:8000
```

On Windows, activate the environment using `.venv\Scripts\activate` instead. Configure the backend's database, allowed hosts, service URLs, and secret key through environment variables before starting the application. Do not commit credentials or production secrets.

Open `http://localhost:8000/` for the application and `http://localhost:8000/admin/` for Django administration. Rebuild the frontend after changing React source files when serving the production frontend bundle through Django.

## Registration

The sign-up component is located at `server/frontend/src/components/Register/Register.jsx`. It provides all five required fields:

1. Username
2. First Name
3. Last Name
4. Email
5. Password

The **Register** button submits JSON to the same-origin `POST /djangoapp/register` endpoint:

```json
{
  "username": "alexdriver",
  "first_name": "Alex",
  "last_name": "Morgan",
  "email": "alex@example.com",
  "password": "a-user-selected-password"
}
```

The frontend expects a successful response containing `{"status": "Authenticated", "username": "alexdriver"}` after the backend creates and signs in the user. The endpoint must validate input, reject duplicate usernames, apply Django password validation, hash passwords using Django's user creation APIs, and establish the authenticated session. Error responses should use a non-2xx status and a JSON `error` or `message` string.

For CSRF-protected requests, the Django page serving the React application must issue the `csrftoken` cookie, for example with `ensure_csrf_cookie`. The component sends that token in the `X-CSRFToken` header and includes same-origin session cookies.

## Main user journeys

- Browse dealerships and filter by state without signing in.
- Open a dealership to view its details and reviews.
- Register or sign in to access the Review Dealer action.
- Submit a review and inspect its sentiment classification.
- Sign out to end the authenticated session.

## Submission evidence

Capture terminal output and screenshots from actual application runs. Store evidence using the filenames required by the course rubric. Deployment URLs and workflow results should reflect real deployments and completed workflow runs, not sample output.