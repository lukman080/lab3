const { Pool } = require('pg');

require('dotenv').config();//สำคัญ

const pool = new Pool({
 connectionString: process.env.DATABASE_URL,
});

module.exports = pool; //ต้องการไฟล์อื่นเรียดต่อ ต้องใช้ module.exports
