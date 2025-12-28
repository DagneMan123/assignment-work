const mysql = require('mysql2');
require('dotenv').config();

// የዳታቤዝ ግንኙነት ገንዳ (Pool) መፍጠር
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'blogsphere_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// ግንኙነቱን ለመፈተሽ (ይህ ክፍል ነው የተሳሳተው)
const testConnection = async () => {
  try {
    const connection = await pool.promise().getConnection();
    console.log('✅ Successfully connected to MySQL database');
    connection.release(); // ግንኙነቱን መልቀቅ
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
  }
};

testConnection();

// ለሌሎች ፋይሎች አሳልፎ መስጠት (Promise version)
module.exports = pool.promise();