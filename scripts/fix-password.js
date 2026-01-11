const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: false,
});

async function fixPassword() {
  const client = await pool.connect();
  
  try {
    console.log('🔧 Fixing admin password...');
    
    const password = 'admin123';
    const newHash = await bcrypt.hash(password, 10);
    
    await client.query(
      'UPDATE users SET password_hash = $1 WHERE email = $2',
      [newHash, 'admin@shop.com']
    );
    
    // Verify
    const result = await client.query(
      'SELECT password_hash FROM users WHERE email = $1',
      ['admin@shop.com']
    );
    
    const isValid = await bcrypt.compare(password, result.rows[0].password_hash);
    
    if (isValid) {
      console.log('✅ Password fixed successfully!');
      console.log('\n📋 Credentials:');
      console.log('   Email: admin@shop.com');
      console.log('   Password: admin123');
    } else {
      console.log('❌ Failed to fix password!');
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

fixPassword().catch(console.error);
