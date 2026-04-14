require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

async function check() {
    try {
        const res = await pool.query('SELECT NOW()');
        console.log("Connected!", res.rows);
        
        // try to initDB again
        await pool.query(`
          CREATE TABLE IF NOT EXISTS users (
            id         SERIAL PRIMARY KEY,
            name       VARCHAR(100) NOT NULL,
            email      VARCHAR(150) UNIQUE NOT NULL,
            password   VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT NOW()
          );
        `);

        await pool.query(`
          CREATE TABLE IF NOT EXISTS expenses (
            id         SERIAL PRIMARY KEY,
            user_id    INTEGER REFERENCES users(id) ON DELETE CASCADE,
            title      VARCHAR(150) NOT NULL,
            amount     DECIMAL(10,2) NOT NULL,
            category   VARCHAR(50) NOT NULL,
            type       VARCHAR(10) NOT NULL,
            date       DATE NOT NULL,
            note       TEXT,
            created_at TIMESTAMP DEFAULT NOW()
          );
        `);
        console.log('Tables created or verified.');
        process.exit(0);
    } catch(e) {
        console.error("Connection failed:", e);
        process.exit(1);
    }
}

check();
