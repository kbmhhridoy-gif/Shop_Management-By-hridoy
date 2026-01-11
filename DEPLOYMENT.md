# 🚀 Quick Deployment Guide

## Step-by-Step Deployment to Vercel

### 1. Setup Database (Choose One)

#### Option A: Vercel Postgres (Easiest) ⭐
```bash
1. Go to https://vercel.com/dashboard
2. Click "Storage" → "Create Database" → "Postgres"
3. Copy the connection string (starts with postgresql://)
```

#### Option B: Neon (Free Tier)
```bash
1. Go to https://neon.tech
2. Sign up and create new project
3. Copy connection string from dashboard
```

#### Option C: Supabase (Free Tier)
```bash
1. Go to https://supabase.com
2. Create new project
3. Settings → Database → Connection string
4. Copy and use "Connection pooling" string
```

### 2. Import Database Schema

Once you have your database URL, import the schema:

```bash
# Install PostgreSQL client if needed
# Mac: brew install postgresql
# Ubuntu: sudo apt-get install postgresql-client

# Import schema
psql "YOUR_DATABASE_URL" -f schema.sql
```

Or use online SQL editor:
- Vercel Postgres: Use the SQL editor in Vercel dashboard
- Neon: Use SQL Editor in dashboard
- Supabase: Use SQL Editor in dashboard

Just copy and paste the contents of `schema.sql` and execute.

### 3. Deploy to Vercel

#### Option 1: Using GitHub (Recommended)

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit"

# Create GitHub repository and push
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main

# Go to Vercel
1. Visit https://vercel.com/new
2. Import your GitHub repository
3. Add environment variables (see below)
4. Click "Deploy"
```

#### Option 2: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Add environment variables
vercel env add DATABASE_URL
vercel env add JWT_SECRET
vercel env add NEXT_PUBLIC_API_URL

# Deploy to production
vercel --prod
```

### 4. Environment Variables

Add these in Vercel Dashboard or CLI:

```env
# Database URL (from step 1)
DATABASE_URL=postgresql://user:pass@host/db?sslmode=require

# JWT Secret (generate random string)
JWT_SECRET=your-super-secret-random-string-min-32-chars

# API URL (your Vercel deployment URL)
NEXT_PUBLIC_API_URL=https://your-app.vercel.app
```

**Generate JWT Secret:**
```bash
# Mac/Linux
openssl rand -base64 32

# Or use online generator
# https://randomkeygen.com/
```

### 5. Post-Deployment Checklist

✅ Visit your deployment URL
✅ Login with admin@shop.com / admin123
✅ **CHANGE ADMIN PASSWORD IMMEDIATELY**
✅ Create new user accounts with proper roles
✅ Test all features
✅ Add some sample products
✅ Create a test sale

### 6. Troubleshooting

#### Build Fails
```bash
# Check Vercel deployment logs
# Common issues:
- Missing environment variables
- Database connection failed
- Node version mismatch
```

#### Database Connection Error
```bash
# Ensure connection string includes ?sslmode=require
DATABASE_URL=postgresql://...?sslmode=require

# Test connection
psql "YOUR_DATABASE_URL"
```

#### Pages Don't Load
```bash
# Check Vercel logs
# Verify NEXT_PUBLIC_API_URL is set correctly
# Make sure it matches your deployment URL
```

### 7. Domain Setup (Optional)

```bash
1. Go to Vercel Dashboard → Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Update NEXT_PUBLIC_API_URL to your custom domain
```

### 8. Continuous Deployment

Every push to `main` branch will automatically deploy:
```bash
git add .
git commit -m "Update feature"
git push origin main
# Vercel automatically deploys!
```

### 9. Database Backup

Setup automatic backups:

**Vercel Postgres:**
- Automatic backups included

**Neon:**
- Settings → Backups → Enable automatic backups

**Supabase:**
- Settings → Database → Backups

Or manual backup:
```bash
# Export database
pg_dump "YOUR_DATABASE_URL" > backup.sql

# Restore if needed
psql "YOUR_DATABASE_URL" < backup.sql
```

### 10. Monitoring

Monitor your deployment:
- Vercel Dashboard → Analytics
- Check error logs regularly
- Monitor database usage
- Set up alerts for critical issues

---

## Need Help?

**Common Issues:**

1. **500 Error on API routes**
   - Check database connection
   - Verify environment variables
   - Check Vercel function logs

2. **Login doesn't work**
   - Verify database schema imported
   - Check JWT_SECRET is set
   - Clear browser cookies

3. **Slow performance**
   - Check database query optimization
   - Monitor Vercel function execution time
   - Consider upgrading database plan

**Resources:**
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

---

**Estimated Deployment Time: 15-20 minutes**

Good luck! 🎉
