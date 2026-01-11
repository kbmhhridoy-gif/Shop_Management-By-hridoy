# 🏪 Shop Management System

A complete, production-ready shop management system built with Next.js 14, TypeScript, PostgreSQL, and Tailwind CSS.

## ✨ Features

### Core Functionality
- ✅ **User Authentication & Authorization** (Admin, Manager, Viewer roles)
- ✅ **Inventory Management** (120+ products with search, low stock alerts)
- ✅ **Sales Management** (Daily sales entry with automatic stock deduction)
- ✅ **Employee Management** (Employee records and salary tracking)
- ✅ **Financial Tracking** (Deposits, expenses, profit/loss reports)
- ✅ **Dashboard & Analytics** (Real-time charts and statistics)
- ✅ **Report Generation** (PDF & Excel exports)

### Technical Features
- 🔐 JWT-based authentication
- 🎨 Responsive design with Tailwind CSS
- 📊 Interactive charts with Recharts
- 🗄️ PostgreSQL database with proper indexing
- 🚀 Optimized for production deployment
- 📱 Mobile-friendly interface

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Local Development

1. **Clone and Install**
\`\`\`bash
cd shop-management
npm install
\`\`\`

2. **Setup Environment Variables**
\`\`\`bash
cp .env.example .env
\`\`\`

Edit `.env` with your database credentials:
\`\`\`env
DATABASE_URL=postgresql://user:password@localhost:5432/shop_management
JWT_SECRET=your-super-secret-jwt-key-change-this
NEXT_PUBLIC_API_URL=http://localhost:3000
\`\`\`

3. **Setup Database**
\`\`\`bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE shop_management;

# Import schema
\i schema.sql
\`\`\`

Or run the schema file directly:
\`\`\`bash
psql -U postgres -d shop_management -f schema.sql
\`\`\`

4. **Run Development Server**
\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000` and login with:
- **Email:** admin@shop.com
- **Password:** admin123

## 🌐 Deploy to Vercel

### Step 1: Setup Database

Choose one of these PostgreSQL hosting options:

#### Option A: Vercel Postgres (Recommended)
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Storage" → "Create Database" → "Postgres"
3. Copy the connection string

#### Option B: Neon (Free Tier)
1. Go to [Neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string

#### Option C: Supabase (Free Tier)
1. Go to [Supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → Database → Connection string
4. Copy the connection string

### Step 2: Import Database Schema

Once you have your database URL, import the schema:

\`\`\`bash
# Using psql
psql "YOUR_DATABASE_URL" -f schema.sql

# Or connect and paste the contents of schema.sql
\`\`\`

### Step 3: Deploy to Vercel

#### Method 1: GitHub (Recommended)

1. **Push to GitHub**
\`\`\`bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
\`\`\`

2. **Deploy on Vercel**
   - Go to [Vercel Dashboard](https://vercel.com/new)
   - Click "Import Project"
   - Select your GitHub repository
   - Configure environment variables:
     - `DATABASE_URL` - Your PostgreSQL connection string
     - `JWT_SECRET` - Random secure string (generate with: `openssl rand -base64 32`)
     - `NEXT_PUBLIC_API_URL` - Your Vercel deployment URL (e.g., `https://your-app.vercel.app`)
   - Click "Deploy"

#### Method 2: Vercel CLI

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Set environment variables
vercel env add DATABASE_URL
vercel env add JWT_SECRET
vercel env add NEXT_PUBLIC_API_URL

# Deploy to production
vercel --prod
\`\`\`

### Step 4: Post-Deployment

1. Visit your deployment URL
2. Login with default credentials:
   - Email: admin@shop.com
   - Password: admin123
3. **IMPORTANT:** Change the admin password immediately!

## 📁 Project Structure

\`\`\`
shop-management/
├── app/
│   ├── (dashboard)/          # Protected dashboard routes
│   │   ├── dashboard/        # Main dashboard
│   │   ├── inventory/        # Inventory management
│   │   ├── sales/            # Sales tracking
│   │   ├── employees/        # Employee management
│   │   ├── salary/           # Salary management
│   │   ├── deposits/         # Deposit tracking
│   │   ├── expenses/         # Expense tracking
│   │   └── reports/          # Report generation
│   ├── api/                  # API routes
│   │   ├── auth/            # Authentication
│   │   ├── products/        # Product CRUD
│   │   ├── sales/           # Sales operations
│   │   ├── employees/       # Employee CRUD
│   │   ├── salary-payments/ # Salary tracking
│   │   ├── deposits/        # Deposit operations
│   │   ├── expenses/        # Expense tracking
│   │   ├── dashboard/       # Dashboard stats
│   │   └── reports/         # Report generation
│   ├── login/               # Login page
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/
│   ├── Sidebar.tsx          # Navigation sidebar
│   └── Header.tsx           # Header with user info
├── lib/
│   ├── db.ts               # Database connection
│   └── auth.ts             # JWT utilities
├── middleware.ts            # Auth & role middleware
├── schema.sql              # Database schema
└── package.json
\`\`\`

## 🔐 User Roles & Permissions

| Feature | Admin | Manager | Viewer |
|---------|-------|---------|--------|
| Dashboard | ✅ | ✅ | ✅ |
| View Inventory | ✅ | ✅ | ✅ |
| Manage Inventory | ✅ | ✅ | ❌ |
| Create Sales | ✅ | ✅ | ❌ |
| View Deposits | ✅ | ✅ | ✅ |
| Add Deposits | ✅ | ✅ | ❌ |
| Manage Employees | ✅ | ❌ | ❌ |
| Salary Payments | ✅ | ❌ | ❌ |
| Manage Expenses | ✅ | ❌ | ❌ |
| View Reports | ✅ | ✅ | ✅ |
| Export Reports | ✅ | ✅ | ✅ |

## 🗄️ Database Schema

### Core Tables
- **users** - User accounts with role-based access
- **products** - Product catalog with stock tracking
- **inventory_logs** - Stock IN/OUT transactions
- **sales** - Sales transactions
- **sale_items** - Individual items in each sale
- **employees** - Employee records
- **salary_payments** - Monthly salary tracking
- **deposits** - Cash/bank deposits
- **expenses** - Business expenses

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - List products (with pagination & search)
- `POST /api/products` - Create product
- `GET /api/products/[id]` - Get single product
- `PUT /api/products/[id]` - Update product
- `DELETE /api/products/[id]` - Delete product

### Sales
- `GET /api/sales` - List sales
- `POST /api/sales` - Create sale (auto stock deduction)
- `GET /api/sales/[id]` - Get sale details

### Employees
- `GET /api/employees` - List employees
- `POST /api/employees` - Create employee
- `PUT /api/employees/[id]` - Update employee
- `DELETE /api/employees/[id]` - Delete employee

### Reports
- `GET /api/dashboard` - Dashboard statistics
- `GET /api/reports/profit-loss` - Monthly profit/loss report

## 🛠️ Tech Stack

- **Frontend:** Next.js 14, React, TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Backend:** Next.js API Routes
- **Database:** PostgreSQL
- **Authentication:** JWT, bcrypt
- **Reports:** jsPDF, xlsx
- **Deployment:** Vercel

## 🔧 Environment Variables

\`\`\`env
# Database
DATABASE_URL=postgresql://user:password@host:5432/database

# Authentication (generate with: openssl rand -base64 32)
JWT_SECRET=your-random-secret-key

# API URL (your deployment URL)
NEXT_PUBLIC_API_URL=https://your-app.vercel.app
\`\`\`

## 📝 Default Credentials

**Admin Account:**
- Email: admin@shop.com
- Password: admin123

⚠️ **Change these credentials immediately after first login!**

## 🚨 Security Notes

1. **Change default admin credentials** immediately
2. Use a **strong JWT_SECRET** (min 32 characters)
3. Enable **SSL** for database connections in production
4. Implement **rate limiting** for API endpoints (optional)
5. Regular **database backups**
6. Keep dependencies **up to date**

## 📈 Performance Optimization

- Database queries use indexes for fast lookups
- Pagination for large datasets
- Lazy loading for components
- Optimized images and assets
- Server-side rendering where appropriate

## 🐛 Troubleshooting

### Database Connection Issues
\`\`\`bash
# Test database connection
psql "YOUR_DATABASE_URL"
\`\`\`

### Build Errors
\`\`\`bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
\`\`\`

### Deployment Issues
- Verify all environment variables are set in Vercel
- Check build logs in Vercel dashboard
- Ensure DATABASE_URL includes `?sslmode=require` for production

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review Vercel deployment logs
3. Verify database connectivity
4. Check environment variables

## 📄 License

MIT License - Feel free to use for personal or commercial projects.

## 🎯 Future Enhancements

- [ ] Barcode/QR scanning
- [ ] Mobile app
- [ ] Multi-branch support
- [ ] Advanced analytics
- [ ] Email notifications
- [ ] Backup automation
- [ ] Multi-currency support
- [ ] Supplier management

---

**Built with ❤️ for efficient shop management**
