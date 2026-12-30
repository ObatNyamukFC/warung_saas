# Demo Credentials

This document contains demo user accounts for testing the Business Intelligence Platform without a real backend.

## 🔐 Demo Accounts

The application includes a mock authentication API that accepts the following demo credentials:

### Regular User Account
- **Email:** `demo@business.com`
- **Password:** `demo123`
- **Role:** User
- **Name:** Demo User

### Admin Account
- **Email:** `admin@business.com`
- **Password:** `admin123`
- **Role:** Admin
- **Name:** Admin User

## 🚀 How to Use

1. Start the development server:
   ```bash
   pnpm dev
   ```

2. Navigate to `http://localhost:3001/login`

3. Enter one of the demo credentials above

4. You will be logged in and redirected to the dashboard

## 🔧 Technical Details

### Mock API Implementation

The demo authentication is implemented using Next.js API routes:

- **Login Endpoint:** `/api/auth/login`
- **Logout Endpoint:** `/api/auth/logout`

These endpoints simulate a real backend API with:
- 500ms simulated network delay
- Proper JWT-like token generation
- Cookie-based session management
- Error handling for invalid credentials

### Authentication Flow

1. User submits login form with email/password
2. Frontend calls `/api/auth/login` API route
3. API validates credentials against demo users
4. On success, returns user data and tokens
5. Frontend stores tokens in localStorage and cookies
6. Middleware validates cookie for protected routes
7. User is redirected to dashboard

### Security Notes

⚠️ **IMPORTANT:** This is a mock authentication system for development/demo purposes only.

**DO NOT use these credentials in production!**

In production, you should:
- Replace mock API routes with real backend authentication
- Implement proper password hashing (bcrypt, argon2)
- Use secure JWT token generation with secret keys
- Implement refresh token rotation
- Add rate limiting and brute force protection
- Use HTTPS for all authentication requests
- Implement proper session management
- Add multi-factor authentication (MFA)

## 🔄 Switching to Real Backend

When you're ready to connect to a real backend:

1. Update the API base URL in `apps/web/.env`:
   ```env
   NEXT_PUBLIC_API_URL=https://your-backend-api.com
   ```

2. Remove or disable the mock API routes:
   - Delete `apps/web/src/app/api/auth/login/route.ts`
   - Delete `apps/web/src/app/api/auth/logout/route.ts`

3. The authentication hook (`apps/web/src/hooks/use-auth.ts`) will automatically use the real API

4. Update middleware if needed for your backend's token format

## 📝 Adding More Demo Users

To add more demo users, edit `apps/web/src/app/api/auth/login/route.ts`:

```typescript
const DEMO_USERS = [
  {
    id: '1',
    email: 'demo@business.com',
    password: 'demo123',
    name: 'Demo User',
    role: 'user',
  },
  {
    id: '2',
    email: 'admin@business.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
  },
  // Add your new demo user here
  {
    id: '3',
    email: 'newuser@business.com',
    password: 'password123',
    name: 'New User',
    role: 'user',
  },
];
```

## 🧪 Testing Different Scenarios

### Test Invalid Credentials
Try logging in with incorrect credentials to see error handling:
- Email: `wrong@email.com`
- Password: `wrongpassword`

Expected: "Invalid email or password" error message

### Test Session Persistence
1. Log in with demo credentials
2. Refresh the page
3. You should remain logged in (token persists in localStorage and cookie)

### Test Logout
1. Log in with demo credentials
2. Click logout button
3. You should be redirected to login page
4. Tokens should be cleared from localStorage and cookies

### Test Protected Routes
1. Without logging in, try to access: `http://localhost:3001/dashboard`
2. You should be redirected to login page
3. After login, you can access all dashboard routes

## 📚 Related Documentation

- [Setup Guide](./SETUP_GUIDE.md) - Complete setup instructions
- [Installation](./INSTALLATION.md) - Installation steps
- [Deployment](./DEPLOYMENT.md) - Production deployment guide
- [Testing](./TESTING.md) - Testing strategies

## 🆘 Troubleshooting

### "Invalid email or password" error
- Double-check you're using the exact credentials listed above
- Email and password are case-sensitive

### Stuck on login page after successful login
- Clear browser cookies and localStorage
- Restart the development server
- Check browser console for errors

### Can't access dashboard routes
- Ensure you're logged in with valid credentials
- Check that cookies are enabled in your browser
- Verify the `bip_access_token` cookie is set (check browser DevTools)

### API not responding
- Ensure development server is running (`pnpm dev`)
- Check that you're accessing `http://localhost:3001` (not 3000)
- Look for errors in the terminal where dev server is running

---

**Last Updated:** 2026-06-24  
**Version:** 1.0.0