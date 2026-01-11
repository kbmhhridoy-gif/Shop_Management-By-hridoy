# 🏗️ Shop Management System - Architecture Design

## Table of Contents
1. [System Overview](#system-overview)
2. [Architecture Diagram](#architecture-diagram)
3. [Technology Stack](#technology-stack)
4. [Layer Architecture](#layer-architecture)
5. [Database Design](#database-design)
6. [API Architecture](#api-architecture)
7. [Authentication & Authorization](#authentication--authorization)
8. [Data Flow](#data-flow)
9. [Security Architecture](#security-architecture)
10. [Deployment Architecture](#deployment-architecture)

---

## System Overview

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │   Browser    │  │    Mobile    │  │   Desktop    │         │
│  │   (React)    │  │   (Future)   │  │   (Future)   │         │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘         │
│         │                  │                  │                  │
└─────────┼──────────────────┼──────────────────┼──────────────────┘
          │                  │                  │
          └──────────────────┴──────────────────┘
                             │
                    HTTPS / WebSocket
                             │
┌─────────────────────────────┼──────────────────────────────────┐
│                    APPLICATION LAYER                             │
│                             │                                    │
│  ┌──────────────────────────▼───────────────────────────────┐  │
│  │              Next.js 14 Application                       │  │
│  │  ┌─────────────────────────────────────────────────────┐ │  │
│  │  │           Presentation Layer (Pages)                 │ │  │
│  │  │  • Dashboard  • Inventory  • Sales  • Reports       │ │  │
│  │  └─────────────────────────────────────────────────────┘ │  │
│  │  ┌─────────────────────────────────────────────────────┐ │  │
│  │  │              Middleware Layer                        │ │  │
│  │  │  • Authentication  • Authorization  • Validation    │ │  │
│  │  └─────────────────────────────────────────────────────┘ │  │
│  │  ┌─────────────────────────────────────────────────────┐ │  │
│  │  │              Business Logic Layer (API)             │ │  │
│  │  │  • Product Service  • Sales Service                 │ │  │
│  │  │  • Auth Service     • Report Service                │ │  │
│  │  └─────────────────────────────────────────────────────┘ │  │
│  │  ┌─────────────────────────────────────────────────────┐ │  │
│  │  │              Data Access Layer                       │ │  │
│  │  │  • Database Queries  • Connection Pool              │ │  │
│  │  └─────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────┬───────────────────────────────┘  │
└─────────────────────────────┼──────────────────────────────────┘
                              │
                         SQL Queries
                              │
┌─────────────────────────────▼──────────────────────────────────┐
│                        DATA LAYER                               │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              PostgreSQL Database                          │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐         │  │
│  │  │   Users    │  │  Products  │  │   Sales    │         │  │
│  │  └────────────┘  └────────────┘  └────────────┘         │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐         │  │
│  │  │ Employees  │  │  Expenses  │  │  Deposits  │         │  │
│  │  └────────────┘  └────────────┘  └────────────┘         │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Architecture Diagram

### System Component Diagram

```
                    ┌─────────────────────────────────────┐
                    │         VERCEL PLATFORM             │
                    │                                     │
┌───────────────┐   │  ┌──────────────────────────────┐  │
│   End Users   │──────▶│     Next.js Application     │  │
│  (Browsers)   │   │  │  ┌────────────────────────┐  │  │
└───────────────┘   │  │  │   Frontend (React)     │  │  │
                    │  │  │  • Pages               │  │  │
                    │  │  │  • Components          │  │  │
                    │  │  │  • State Management    │  │  │
                    │  │  └────────────────────────┘  │  │
                    │  │  ┌────────────────────────┐  │  │
                    │  │  │   Middleware           │  │  │
                    │  │  │  • Auth Check          │  │  │
                    │  │  │  • Role Verification   │  │  │
                    │  │  └────────────────────────┘  │  │
                    │  │  ┌────────────────────────┐  │  │
                    │  │  │   API Routes           │  │  │
                    │  │  │  • /api/auth           │  │  │
                    │  │  │  • /api/products       │  │  │
                    │  │  │  • /api/sales          │  │  │
                    │  │  │  • /api/reports        │  │  │
                    │  │  └────────────────────────┘  │  │
                    │  └──────────┬───────────────────┘  │
                    └─────────────┼──────────────────────┘
                                  │
                                  │ SQL/TCP
                                  │
                    ┌─────────────▼──────────────────────┐
                    │   PostgreSQL Database              │
                    │   (Vercel/Neon/Supabase)          │
                    │                                    │
                    │  ┌──────────────────────────────┐  │
                    │  │   Connection Pool            │  │
                    │  │   (Max 10 connections)       │  │
                    │  └──────────────────────────────┘  │
                    │  ┌──────────────────────────────┐  │
                    │  │   Tables & Relations         │  │
                    │  │   • Users                    │  │
                    │  │   • Products                 │  │
                    │  │   • Sales & Items            │  │
                    │  │   • Employees & Salaries     │  │
                    │  └──────────────────────────────┘  │
                    └────────────────────────────────────┘
```

---

## Technology Stack

### Frontend Stack
```
┌─────────────────────────────────────────┐
│           Frontend Stack                │
├─────────────────────────────────────────┤
│ Framework:      Next.js 14 (App Router) │
│ Language:       TypeScript 5            │
│ UI Library:     React 18                │
│ Styling:        Tailwind CSS            │
│ Charts:         Recharts                │
│ Icons:          Lucide React            │
│ Date Handling:  date-fns                │
│ Validation:     Zod                     │
│ PDF Export:     jsPDF                   │
│ Excel Export:   xlsx                    │
└─────────────────────────────────────────┘
```

### Backend Stack
```
┌─────────────────────────────────────────┐
│           Backend Stack                 │
├─────────────────────────────────────────┤
│ Runtime:        Node.js 18+             │
│ Framework:      Next.js API Routes      │
│ Language:       TypeScript              │
│ Database:       PostgreSQL 14+          │
│ ORM/Query:      node-pg (Direct SQL)    │
│ Auth:           JWT + bcrypt            │
│ Validation:     Zod schemas             │
└─────────────────────────────────────────┘
```

### Infrastructure
```
┌─────────────────────────────────────────┐
│         Infrastructure                  │
├─────────────────────────────────────────┤
│ Hosting:        Vercel                  │
│ Database:       Vercel Postgres/Neon    │
│ CDN:            Vercel Edge Network     │
│ SSL/TLS:        Automatic (Vercel)      │
│ Monitoring:     Vercel Analytics        │
│ Deployment:     Git-based (CI/CD)       │
└─────────────────────────────────────────┘
```

---

## Layer Architecture

### 1. Presentation Layer (Frontend)

```typescript
app/
├── (dashboard)/              # Protected routes group
│   ├── layout.tsx           # Dashboard layout with nav
│   ├── dashboard/           # Main dashboard
│   ├── inventory/           # Inventory management
│   ├── sales/               # Sales transactions
│   ├── employees/           # Employee management
│   ├── salary/              # Salary tracking
│   ├── expenses/            # Expense tracking
│   └── reports/             # Reports & analytics
├── login/                   # Public login page
├── layout.tsx              # Root layout
└── globals.css             # Global styles

components/
├── Sidebar.tsx             # Navigation sidebar
└── Header.tsx              # Header with user info
```

**Responsibilities:**
- User interface rendering
- User input handling
- Client-side state management
- API consumption
- Data visualization (charts)

### 2. Middleware Layer

```typescript
middleware.ts
├── Token Verification
├── Route Protection
├── Role-Based Access Control
└── Request/Response Logging

Functions:
- verifyToken()          # JWT validation
- checkAuthentication()  # Auth guard
- checkAuthorization()   # Role-based access
- redirectUnauthorized() # Redirect logic
```

**Responsibilities:**
- Request interception
- Authentication verification
- Authorization checks
- Route protection
- Request/response modification

### 3. Business Logic Layer (API)

```typescript
app/api/
├── auth/
│   ├── login/route.ts      # User authentication
│   ├── logout/route.ts     # Session termination
│   └── me/route.ts         # Current user info
├── products/
│   ├── route.ts            # List/Create products
│   └── [id]/route.ts       # Get/Update/Delete product
├── sales/
│   ├── route.ts            # List/Create sales
│   └── [id]/route.ts       # Get sale details
├── employees/
│   ├── route.ts            # Employee CRUD
│   └── [id]/route.ts       # Individual employee
├── salary-payments/
│   └── route.ts            # Salary tracking
├── deposits/
│   └── route.ts            # Deposit management
├── expenses/
│   └── route.ts            # Expense tracking
├── inventory-logs/
│   └── route.ts            # Stock movements
├── dashboard/
│   └── route.ts            # Dashboard statistics
└── reports/
    └── profit-loss/route.ts # P&L report

Each API Route:
├── Input Validation (Zod)
├── Business Logic
├── Database Operations
├── Error Handling
└── Response Formatting
```

**Responsibilities:**
- Request validation
- Business rule enforcement
- Transaction management
- Data transformation
- Error handling

### 4. Data Access Layer

```typescript
lib/
├── db.ts                   # Database connection
│   ├── Connection Pool
│   ├── Query Function
│   └── Client Management
└── auth.ts                 # Auth utilities
    ├── Token Generation
    ├── Token Verification
    └── Cookie Management

Database Operations:
- query()                   # Execute SQL queries
- getClient()              # Get pooled connection
- transaction()            # Transaction handling
```

**Responsibilities:**
- Database connection pooling
- Query execution
- Transaction management
- Connection lifecycle
- Error propagation

---

## Database Design

### Entity Relationship Diagram

```
┌─────────────┐
│    users    │
├─────────────┤
│ id          │──┐
│ name        │  │
│ email       │  │
│ password    │  │
│ role        │  │
└─────────────┘  │
                 │ created_by
                 │
┌─────────────┐  │    ┌──────────────┐
│  products   │◄─┼────│ inventory_   │
├─────────────┤  │    │    logs      │
│ id          │──┼───►├──────────────┤
│ name        │  │    │ id           │
│ category    │  │    │ product_id   │
│ purchase_$  │  │    │ type         │
│ selling_$   │  │    │ quantity     │
│ stock_qty   │  │    │ price        │
│ threshold   │  │    │ note         │
└─────────────┘  │    │ created_by   │
       │         │    └──────────────┘
       │         │
       │ product_id
       │         │
       ▼         │
┌─────────────┐  │    ┌──────────────┐
│ sale_items  │  │    │    sales     │
├─────────────┤  │    ├──────────────┤
│ id          │  └───►│ id           │
│ sale_id     │◄──────│ date         │
│ product_id  │       │ total_amount │
│ quantity    │       │ payment_meth │
│ price       │       │ customer     │
│ total       │       │ created_by   │
└─────────────┘       └──────────────┘
                             │
                             │ created_by
                             │
┌─────────────┐       ┌──────┴───────┐
│ employees   │       │  deposits    │
├─────────────┤       ├──────────────┤
│ id          │──┐    │ id           │
│ name        │  │    │ date         │
│ role        │  │    │ amount       │
│ salary      │  │    │ method       │
│ status      │  │    │ source       │
└─────────────┘  │    │ created_by   │
       │         │    └──────────────┘
       │         │
       │ employee_id  │
       │         │    
       ▼         │    ┌──────────────┐
┌─────────────┐  │    │  expenses    │
│   salary_   │  │    ├──────────────┤
│  payments   │  │    │ id           │
├─────────────┤  └───►│ category     │
│ id          │       │ amount       │
│ employee_id │       │ date         │
│ month       │       │ note         │
│ amount      │       │ created_by   │
│ status      │       └──────────────┘
└─────────────┘
```

### Table Specifications

#### Core Tables

**1. users**
```sql
Purpose: User accounts and authentication
Columns:
  - id: SERIAL PRIMARY KEY
  - name: VARCHAR(255) NOT NULL
  - email: VARCHAR(255) UNIQUE NOT NULL
  - password_hash: VARCHAR(255) NOT NULL
  - role: VARCHAR(50) NOT NULL (admin/manager/viewer)
  - created_at: TIMESTAMP
  - updated_at: TIMESTAMP
Indexes:
  - PRIMARY KEY (id)
  - UNIQUE INDEX (email)
```

**2. products**
```sql
Purpose: Product catalog with inventory
Columns:
  - id: SERIAL PRIMARY KEY
  - name: VARCHAR(255) NOT NULL
  - category: VARCHAR(100)
  - purchase_price: DECIMAL(10,2) NOT NULL
  - selling_price: DECIMAL(10,2) NOT NULL
  - stock_quantity: INTEGER DEFAULT 0
  - low_stock_threshold: INTEGER DEFAULT 10
  - created_at: TIMESTAMP
  - updated_at: TIMESTAMP
Indexes:
  - PRIMARY KEY (id)
  - INDEX (name)
  - INDEX (category)
Business Rules:
  - selling_price should be > purchase_price
  - stock_quantity cannot be negative
```

**3. sales**
```sql
Purpose: Sales transactions
Columns:
  - id: SERIAL PRIMARY KEY
  - date: DATE DEFAULT CURRENT_DATE
  - total_amount: DECIMAL(10,2) NOT NULL
  - payment_method: VARCHAR(50) DEFAULT 'cash'
  - customer_name: VARCHAR(255)
  - created_by: INTEGER REFERENCES users(id)
  - created_at: TIMESTAMP
Indexes:
  - PRIMARY KEY (id)
  - INDEX (date)
  - FOREIGN KEY (created_by)
```

**4. sale_items**
```sql
Purpose: Individual items in each sale
Columns:
  - id: SERIAL PRIMARY KEY
  - sale_id: INTEGER REFERENCES sales(id) ON DELETE CASCADE
  - product_id: INTEGER REFERENCES products(id)
  - quantity: INTEGER NOT NULL
  - price: DECIMAL(10,2) NOT NULL
  - total: DECIMAL(10,2) NOT NULL
  - created_at: TIMESTAMP
Indexes:
  - PRIMARY KEY (id)
  - INDEX (sale_id)
  - FOREIGN KEY (sale_id, product_id)
```

### Database Relationships

```
One-to-Many:
  users → products (created_by)
  users → sales (created_by)
  users → inventory_logs (created_by)
  products → sale_items (product_id)
  products → inventory_logs (product_id)
  sales → sale_items (sale_id)
  employees → salary_payments (employee_id)

Cascade Deletes:
  sales → sale_items (DELETE CASCADE)
  products → inventory_logs (DELETE CASCADE)
  employees → salary_payments (DELETE CASCADE)
```

---

## API Architecture

### RESTful API Design

```
Authentication Endpoints:
POST   /api/auth/login          # User login
POST   /api/auth/logout         # User logout
GET    /api/auth/me             # Get current user

Product Management:
GET    /api/products            # List products (paginated)
POST   /api/products            # Create product
GET    /api/products/:id        # Get single product
PUT    /api/products/:id        # Update product
DELETE /api/products/:id        # Delete product

Inventory Operations:
GET    /api/inventory-logs      # List stock movements
POST   /api/inventory-logs      # Add stock IN/OUT

Sales Management:
GET    /api/sales               # List sales (filtered)
POST   /api/sales               # Create sale + deduct stock
GET    /api/sales/:id           # Get sale with items

Employee Management:
GET    /api/employees           # List employees
POST   /api/employees           # Create employee
GET    /api/employees/:id       # Get employee
PUT    /api/employees/:id       # Update employee
DELETE /api/employees/:id       # Delete employee

Financial Tracking:
GET    /api/salary-payments     # List payments
POST   /api/salary-payments     # Record payment
GET    /api/deposits            # List deposits
POST   /api/deposits            # Add deposit
GET    /api/expenses            # List expenses
POST   /api/expenses            # Add expense

Analytics & Reports:
GET    /api/dashboard           # Dashboard statistics
GET    /api/reports/profit-loss # Monthly P&L report
```

### API Request/Response Flow

```
┌──────────┐
│  Client  │
└────┬─────┘
     │
     │ 1. HTTP Request + JWT Cookie
     ▼
┌──────────────┐
│  Middleware  │
└────┬─────────┘
     │
     │ 2. Verify Token
     │ 3. Check Role
     │ 4. Attach User
     ▼
┌──────────────┐
│  API Route   │
└────┬─────────┘
     │
     │ 5. Validate Input (Zod)
     │ 6. Execute Business Logic
     ▼
┌──────────────┐
│   Database   │
└────┬─────────┘
     │
     │ 7. Query Results
     ▼
┌──────────────┐
│  API Route   │
└────┬─────────┘
     │
     │ 8. Transform Data
     │ 9. Format Response
     ▼
┌──────────────┐
│  Client      │
└──────────────┘
```

### API Response Format

```typescript
// Success Response
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}

// Error Response
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}

// Paginated Response
{
  "success": true,
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}
```

---

## Authentication & Authorization

### Authentication Flow

```
┌─────────────┐
│   Client    │
│  (Browser)  │
└──────┬──────┘
       │
       │ 1. POST /api/auth/login
       │    { email, password }
       ▼
┌──────────────────┐
│   API Route      │
│  /api/auth/login │
└──────┬───────────┘
       │
       │ 2. Query user by email
       ▼
┌──────────────────┐
│    Database      │
└──────┬───────────┘
       │
       │ 3. Return user + password_hash
       ▼
┌──────────────────┐
│   API Route      │
└──────┬───────────┘
       │
       │ 4. bcrypt.compare(password, hash)
       │ 5. If valid: generateToken({ userId, email, role })
       ▼
┌──────────────────┐
│   JWT Token      │
│  ┌────────────┐  │
│  │  Payload:  │  │
│  │  - userId  │  │
│  │  - email   │  │
│  │  - role    │  │
│  │  - exp     │  │
│  └────────────┘  │
└──────┬───────────┘
       │
       │ 6. Set HttpOnly Cookie
       │    token=JWT; HttpOnly; Secure; SameSite=Lax
       ▼
┌──────────────────┐
│     Client       │
│  (Cookie Stored) │
└──────────────────┘
```

### Authorization Flow

```
┌─────────────┐
│   Client    │
└──────┬──────┘
       │
       │ Request + JWT Cookie
       ▼
┌──────────────────┐
│   Middleware     │
└──────┬───────────┘
       │
       │ 1. Extract token from cookie
       │ 2. jwt.verify(token, JWT_SECRET)
       │ 3. Extract { userId, role }
       ▼
    ┌──────┐
    │ Role │
    └──┬───┘
       │
    ┌──┴────────────────────────┐
    │                           │
    ▼                           ▼
┌─────────┐              ┌─────────┐
│ Admin   │              │ Manager │
│         │              │         │
│ All     │              │ Limited │
│ Access  │              │ Access  │
└────┬────┘              └────┬────┘
     │                        │
     │  Allow                 │  Allow/Deny
     ▼                        ▼
┌──────────────────┐   ┌──────────────────┐
│   API Route      │   │   API Route      │
│   (Executes)     │   │   (Conditional)  │
└──────────────────┘   └──────────────────┘
```

### Role-Based Access Matrix

```
┌─────────────────┬─────────┬─────────┬─────────┐
│    Feature      │  Admin  │ Manager │ Viewer  │
├─────────────────┼─────────┼─────────┼─────────┤
│ View Dashboard  │    ✓    │    ✓    │    ✓    │
│ View Inventory  │    ✓    │    ✓    │    ✓    │
│ Edit Inventory  │    ✓    │    ✓    │    ✗    │
│ Create Sales    │    ✓    │    ✓    │    ✗    │
│ View Sales      │    ✓    │    ✓    │    ✓    │
│ Manage Employees│    ✓    │    ✗    │    ✗    │
│ Salary Payments │    ✓    │    ✗    │    ✗    │
│ Manage Expenses │    ✓    │    ✗    │    ✗    │
│ View Reports    │    ✓    │    ✓    │    ✓    │
│ Export Reports  │    ✓    │    ✓    │    ✓    │
└─────────────────┴─────────┴─────────┴─────────┘
```

---

## Data Flow

### Sales Transaction Flow

```
1. USER ACTION
   └─► Select products + quantities
       └─► Calculate total

2. FORM SUBMISSION
   └─► POST /api/sales
       Body: {
         date: "2026-01-08",
         payment_method: "cash",
         items: [
           { product_id: 1, quantity: 2, price: 100 },
           { product_id: 5, quantity: 1, price: 250 }
         ]
       }

3. API ROUTE PROCESSING
   └─► Begin Transaction
       ├─► Validate input
       ├─► Check stock availability for each item
       │   └─► If insufficient: ROLLBACK + Error
       ├─► Create sale record
       ├─► For each item:
       │   ├─► Create sale_item record
       │   ├─► Deduct from product stock
       │   └─► Create inventory_log (OUT)
       └─► Commit Transaction

4. RESPONSE
   └─► Return created sale with items
       └─► Update UI with new sale
           └─► Refresh stock levels
```

### Inventory Update Flow

```
1. USER ACTION
   └─► Stock IN/OUT operation
       └─► Select product, quantity, price

2. API REQUEST
   └─► POST /api/inventory-logs
       Body: {
         product_id: 10,
         type: "IN",
         quantity: 50,
         price: 80,
         note: "Restocking"
       }

3. TRANSACTION
   └─► Begin Transaction
       ├─► Create inventory_log
       ├─► Update product.stock_quantity
       │   └─► IN: stock += quantity
       │   └─► OUT: stock -= quantity
       └─► Commit Transaction

4. RESPONSE
   └─► Return updated product + log
       └─► Update UI
           └─► Show stock alert if low
```

### Dashboard Statistics Flow

```
1. PAGE LOAD
   └─► GET /api/dashboard?startDate=X&endDate=Y

2. PARALLEL QUERIES
   ├─► Total sales (SUM)
   ├─► Total deposits (SUM)
   ├─► Inventory costs (SUM)
   ├─► Salary payments (SUM)
   ├─► Other expenses (SUM)
   ├─► Daily sales trend (30 days)
   ├─► Top selling products
   └─► Low stock count

3. CALCULATIONS
   ├─► Total Revenue = Sales + Deposits
   ├─► Total Costs = Inventory + Salaries + Expenses
   └─► Net Profit = Revenue - Costs

4. RESPONSE
   └─► Return aggregated data
       └─► Render charts + cards
```

---

## Security Architecture

### Security Layers

```
┌─────────────────────────────────────────────────┐
│              SECURITY LAYERS                    │
├─────────────────────────────────────────────────┤
│                                                 │
│  1. NETWORK LAYER                               │
│     ├─► HTTPS/TLS Encryption                    │
│     ├─► Vercel Edge Network                     │
│     └─► DDoS Protection                         │
│                                                 │
│  2. APPLICATION LAYER                           │
│     ├─► Middleware Authentication               │
│     ├─► Role-Based Authorization                │
│     ├─► Input Validation (Zod)                  │
│     ├─► SQL Injection Prevention (Parameterized)│
│     ├─► XSS Prevention (React escaping)         │
│     └─► CSRF Protection (SameSite cookies)      │
│                                                 │
│  3. DATABASE LAYER                              │
│     ├─► Connection Pooling (Max 10)             │
│     ├─► SSL/TLS Connection                      │
│     ├─► Parameterized Queries                   │
│     └─► Row-Level Security (Future)             │
│                                                 │
│  4. AUTHENTICATION LAYER                        │
│     ├─► bcrypt Password Hashing (Cost: 10)      │
│     ├─► JWT Tokens (7-day expiry)               │
│     ├─► HttpOnly Cookies                        │
│     └─► Secure flag (Production)                │
│                                                 │
└─────────────────────────────────────────────────┘
```

### Security Measures

**1. Password Security**
```typescript
// Hashing on registration/password change
const hash = await bcrypt.hash(password, 10);

// Verification on login
const isValid = await bcrypt.compare(password, hash);
```

**2. JWT Security**
```typescript
// Token generation with expiry
const token = jwt.sign(
  { userId, email, role },
  JWT_SECRET,
  { expiresIn: '7d' }
);

// Cookie settings
response.cookies.set('token', token, {
  httpOnly: true,        // Prevent JS access
  secure: true,          // HTTPS only
  sameSite: 'lax',      // CSRF protection
  maxAge: 604800        // 7 days
});
```

**3. SQL Injection Prevention**
```typescript
// ❌ Vulnerable
query(`SELECT * FROM users WHERE email = '${email}'`);

// ✅ Safe (Parameterized)
query('SELECT * FROM users WHERE email = $1', [email]);
```

**4. XSS Prevention**
```typescript
// React automatically escapes:
<div>{userInput}</div>  // Safe

// Dangerous HTML requires explicit opt-in:
<div dangerouslySetInnerHTML={{ __html: html }} />  // Avoid
```

---

## Deployment Architecture

### Vercel Deployment

```
┌─────────────────────────────────────────────────┐
│              VERCEL PLATFORM                    │
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌───────────────────────────────────────────┐ │
│  │         EDGE NETWORK (CDN)                │ │
│  │  • Static Assets Cached                   │ │
│  │  • Geographic Distribution                │ │
│  │  • DDoS Protection                        │ │
│  └─────────────────┬─────────────────────────┘ │
│                    │                           │
│  ┌─────────────────▼─────────────────────────┐ │
│  │         SERVERLESS FUNCTIONS             │ │
│  │  ┌─────────────────────────────────────┐ │ │
│  │  │  /api/auth/*     (Auth endpoints)   │ │ │
│  │  ├─────────────────────────────────────┤ │ │
│  │  │  /api/products/* (Product API)      │ │ │
│  │  ├─────────────────────────────────────┤ │ │
│  │  │  /api/sales/*    (Sales API)        │ │ │
│  │  ├─────────────────────────────────────┤ │ │
│  │  │  /api/reports/*  (Reports API)      │ │ │
│  │  └─────────────────────────────────────┘ │ │
│  │                                           │ │
│  │  • Auto-scaling                           │ │
│  │  • 10s timeout                            │ │
│  │  • 1024MB memory                          │ │
│  └─────────────────┬─────────────────────────┘ │
└────────────────────┼───────────────────────────┘
                     │
                     │ PostgreSQL Connection
                     │
┌────────────────────▼───────────────────────────┐
│          DATABASE (Vercel Postgres)            │
├────────────────────────────────────────────────┤
│                                                │
│  ┌──────────────────────────────────────────┐ │
│  │         Connection Pool                  │ │
│  │  • Min: 0 connections                    │ │
│  │  • Max: 10 connections                   │ │
│  │  • Idle timeout: 30s                     │ │
│  └──────────────────────────────────────────┘ │
│                                                │
│  ┌──────────────────────────────────────────┐ │
│  │         Data Storage                     │ │
│  │  • PostgreSQL 14+                        │ │
│  │  • Automatic backups                     │ │
│  │  • Point-in-time recovery                │ │
│  └──────────────────────────────────────────┘ │
└────────────────────────────────────────────────┘
```

### CI/CD Pipeline

```
┌─────────────┐
│   GitHub    │
│ Repository  │
└──────┬──────┘
       │
       │ git push
       ▼
┌──────────────────┐
│  GitHub Action   │
│  (Auto-trigger)  │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│  Vercel Build    │
├──────────────────┤
│ 1. Install deps  │
│ 2. Type check    │
│ 3. Build Next.js │
│ 4. Optimize      │
└──────┬───────────┘
       │
       ▼
    ┌──────┐
    │ Pass? │
    └───┬──┘
        │
    ┌───┴────┐
    │        │
   Yes       No
    │        │
    ▼        ▼
┌─────────┐  ┌──────────┐
│ Deploy  │  │  Failed  │
│  Live   │  │  Notify  │
└─────────┘  └──────────┘
    │
    ▼
┌──────────────────┐
│  Vercel Edge     │
│  (Production)    │
└──────────────────┘
```

### Environment Configuration

```
Development:
  • Local PostgreSQL
  • .env.local file
  • Hot reload enabled
  • Debug logging

Staging (Preview):
  • Vercel Preview DB
  • Auto-deployed on PR
  • Test environment
  • Limited resources

Production:
  • Vercel Postgres
  • Environment variables in Vercel
  • Optimized build
  • Full monitoring
  • Auto-scaling
```

---

## Performance Optimization

### Database Optimization

```sql
-- Indexes for fast queries
CREATE INDEX idx_products_name ON products(name);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_sales_date ON sales(date);
CREATE INDEX idx_inventory_logs_date ON inventory_logs(date);

-- Query optimization
EXPLAIN ANALYZE SELECT * FROM products WHERE name ILIKE '%search%';

-- Connection pooling
Max connections: 10
Idle timeout: 30s
Connection reuse: Yes
```

### API Optimization

```typescript
// Pagination
GET /api/products?page=1&limit=20

// Selective fields
SELECT id, name, price FROM products  // Not SELECT *

// Caching strategy
Cache-Control: public, max-age=60  // 1 minute cache

// Batch operations
POST /api/sales  // Create sale with multiple items in one call
```

### Frontend Optimization

```typescript
// Code splitting
const Dashboard = lazy(() => import('./Dashboard'));

// Image optimization
<Image src={...} width={100} height={100} />

// Data fetching
// Server-side: Fast initial load
// Client-side: Dynamic updates
```

---

## Monitoring & Logging

### Application Monitoring

```
Vercel Analytics:
  ├─► Page views
  ├─► User sessions
  ├─► Core Web Vitals
  │   ├─► LCP (Largest Contentful Paint)
  │   ├─► FID (First Input Delay)
  │   └─► CLS (Cumulative Layout Shift)
  └─► Error tracking

Server Logs:
  ├─► API request logs
  ├─► Database query logs
  ├─► Error stack traces
  └─► Performance metrics
```

### Error Handling

```typescript
try {
  // Operation
} catch (error) {
  // Log error
  console.error('Operation failed:', error);
  
  // User-friendly response
  return NextResponse.json(
    { error: 'Operation failed' },
    { status: 500 }
  );
}
```

---

## Scalability Considerations

### Current Capacity

```
Users:         100-1000 concurrent
Products:      120-10,000 items
Transactions:  1000-5000/day
Database:      5-10 GB
API Calls:     100-500/minute
```

### Scaling Strategy

```
Horizontal Scaling:
  • Vercel auto-scales functions
  • Database read replicas (future)
  • CDN for static assets

Vertical Scaling:
  • Upgrade database plan
  • Increase function memory
  • Add caching layer (Redis)

Code Optimization:
  • Query optimization
  • Index tuning
  • Batch operations
  • Lazy loading
```

---

## Future Architecture Enhancements

```
Phase 1 (Current):
  ✅ Monolithic Next.js app
  ✅ Direct database access
  ✅ JWT authentication

Phase 2 (3-6 months):
  ◯ Redis caching layer
  ◯ Background jobs (queue)
  ◯ File upload service
  ◯ Email service integration

Phase 3 (6-12 months):
  ◯ Microservices architecture
  ◯ GraphQL API layer
  ◯ Real-time updates (WebSocket)
  ◯ Mobile app (React Native)
  ◯ Advanced analytics
```

---

This architecture provides a solid foundation for a production-ready shop management system with clear separation of concerns, security best practices, and scalability considerations.
