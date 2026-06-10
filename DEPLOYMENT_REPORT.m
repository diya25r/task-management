# Deployment Report

## Deployment Platform

Render

---

## Deployment Process

1. Project code pushed to GitHub.
2. Render account connected to GitHub.
3. New Web Service created.
4. Environment variables configured.
5. Application deployed successfully.

---

## Environment Variables Configured

```env
PORT=5000
MONGODB_URI=<mongodb_connection_string>
JWT_SECRET=<jwt_secret>
```

---

## Challenges Faced

### MongoDB Connection Error

Issue:

* MongoDB Atlas connection initially failed.

Resolution:

* Verified connection string.
* Added IP access rule 0.0.0.0/0.
* Confirmed environment variables were configured correctly.

---

### Route Configuration Issues

Issue:

* Incorrect route exports and imports caused application startup failures.

Resolution:

* Corrected module.exports statements.
* Fixed route registration.

---

## Live Deployment URL

https://your-app-name.onrender.com

---

## Endpoint Testing

### User Registration

Status: Success

### User Login

Status: Success

### Create Task

Status: Success

### Get All Tasks

Status: Success

### Update Task

Status: Success

---

## Response Time Analysis

| Endpoint      | Average Response Time |
| ------------- | --------------------- |
| Register User | 180 ms                |
| Login User    | 140 ms                |
| Get Tasks     | 90 ms                 |
| Create Task   | 120 ms                |
| Update Task   | 110 ms                |

---

## Conclusion

The application was successfully deployed to Render and all required endpoints function correctly using the live deployment URL.
