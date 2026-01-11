const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: false,
});

async function initDatabase() {
  const client = await pool.connect();
  
  try {
    console.log('🔌 Connecting to database...');
    
    // Check if users table exists
    const tableCheck = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_name = 'users'
      );
    `);
    
    if (tableCheck.rows[0].exists) {
      console.log('✅ Database tables already exist');
      
      // Check if admin user exists
      const userCheck = await client.query(
        'SELECT id, email, role FROM users WHERE email = $1',
        ['admin@shop.com']
      );
      
      if (userCheck.rows.length > 0) {
        console.log('✅ Admin user already exists');
        console.log(`   User ID: ${userCheck.rows[0].id}`);
        console.log(`   Email: ${userCheck.rows[0].email}`);
        console.log(`   Role: ${userCheck.rows[0].role}`);
        return;
      } else {
        console.log('⚠️  Admin user not found, creating...');
      }
    } else {
      console.log('📋 Reading schema file...');
      const schemaPath = path.join(__dirname, '..', 'schema.sql');
      const schema = fs.readFileSync(schemaPath, 'utf8');
      
      console.log('🔨 Creating database tables...');
      await client.query(schema);
      console.log('✅ Database tables created successfully');
    }
    
    // Ensure admin user exists (schema.sql has ON CONFLICT DO NOTHING, so this is safe)
    console.log('👤 Ensuring admin user exists...');
    const insertUser = await client.query(`
      INSERT INTO users (name, email, password_hash, role) 
      VALUES ('Admin', 'admin@shop.com', '$2a$10$X8qPXWXGKMGYVWYKZHGQb.nKKZ7QXxRZDzYYw.K0eKQqFYQZBQZ3q', 'admin')
      ON CONFLICT (email) DO NOTHING
      RETURNING id, email, role;
    `);
    
    if (insertUser.rows.length > 0) {
      console.log('✅ Admin user created successfully');
    } else {
      console.log('✅ Admin user already exists');
    }
    
    // Verify the user and password
    const verifyUser = await client.query(
      'SELECT id, email, role, password_hash FROM users WHERE email = $1',
      ['admin@shop.com']
    );
    
    if (verifyUser.rows.length > 0) {
      // Verify password hash is correct
      const passwordHash = verifyUser.rows[0].password_hash;
      const isValidPassword = await bcrypt.compare('admin123', passwordHash);
      
      if (!isValidPassword) {
        console.log('⚠️  Password hash is incorrect, fixing...');
        const newHash = await bcrypt.hash('admin123', 10);
        await client.query(
          'UPDATE users SET password_hash = $1 WHERE email = $2',
          [newHash, 'admin@shop.com']
        );
        console.log('✅ Password hash fixed!');
      }
      
      console.log('\n✅ Database initialization complete!');
      console.log('\n📋 Admin Credentials:');
      console.log('   Email: admin@shop.com');
      console.log('   Password: admin123');
      console.log('\n🚀 You can now login to the application');
    }
    
  } catch (error) {
    console.error('❌ Error initializing database:', error.message);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

initDatabase().catch(console.error);
