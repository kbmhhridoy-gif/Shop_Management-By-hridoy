# 🔐 Authentication Flow - How Sign-In Works

## Complete Step-by-Step Process

### 1. User Enters Credentials
**Location:** `app/login/page.tsx`
- User types email: `admin@shop.com`
- User types password: `admin123`
- User clicks "Sign In" button

### 2. Form Submission
**Code:** `app/login/page.tsx` - `handleSubmit` function
```javascript
const res = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
})
```
- Sends POST request to `/api/auth/login`
- Includes email and password in JSON body

### 3. API Processing
**Code:** `app/api/auth/login/route.ts`
- ✅ Receives email and password
- ✅ Queries database: `SELECT * FROM users WHERE email = $1`
- ✅ Verifies password: `bcrypt.compare(password, user.password_hash)`
- ✅ If valid:
  - Generates JWT token with user info (userId, email, role)
  - Sets cookie: `token` (httpOnly, 7 days expiration)
  - Returns: `{ message: 'Login successful', user: {...} }`
- ❌ If invalid:
  - Returns: `{ error: 'Invalid credentials' }` (status 401)

### 4. Redirect to Dashboard
**Code:** `app/login/page.tsx` - After successful response
```javascript
if (!res.ok) {
  setError(data.error || 'Login failed')
  return
}

// Success - redirect to dashboard
window.location.href = '/dashboard'
```
- Uses `window.location.href` for full page reload
- Ensures cookies are properly set

### 5. Middleware Protection
**Code:** `middleware.ts`
- Intercepts ALL requests to protected routes
- Checks for `token` cookie
- Verifies token using JWT
- ✅ If valid: Allows access
- ❌ If invalid: Redirects to `/login`

### 6. Dashboard Layout
**Code:** `app/(dashboard)/layout.tsx`
- `getUser()` function runs
- Calls `/api/auth/me` to get current user
- Displays:
  - Sidebar (with navigation menu)
  - Header (with user info and logout button)
  - Dashboard page content

### 7. User is Authenticated
✅ User can now access all protected routes:
- `/dashboard` - Main dashboard
- `/inventory` - Inventory management
- `/sales` - Sales tracking
- `/deposits` - Deposit management
- `/employees` - Employee management (admin only)
- `/salary` - Salary management (admin only)
- `/expenses` - Expense management (admin only)
- `/reports` - Reports

## Security Features

1. **Password Hashing**: Uses bcrypt (salt rounds: 10)
2. **JWT Tokens**: Secure token-based authentication
3. **HttpOnly Cookies**: Prevents XSS attacks
4. **Middleware Protection**: All routes protected by default
5. **Role-Based Access**: Different permissions for admin/manager/viewer
6. **Token Expiration**: 7 days automatic logout

## Flow Diagram

```
User Login Form
    ↓
POST /api/auth/login
    ↓
Database Query (find user)
    ↓
Password Verification (bcrypt)
    ↓
Generate JWT Token
    ↓
Set Cookie (token)
    ↓
Redirect to /dashboard
    ↓
Middleware Check (verify token)
    ↓
Dashboard Layout (get user info)
    ↓
Display Dashboard
```

## Default Credentials

- **Email:** `admin@shop.com`
- **Password:** `admin123`
- **Role:** `admin` (full access)

---

**Note:** The console messages you see (React DevTools, browser extensions) are normal and don't affect functionality.
