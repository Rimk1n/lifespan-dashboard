const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: '8547',
  port: 5432,
});

async function setup() {
  const client = await pool.connect();
  
  try {
    // Create database
    await client.query(`
      SELECT pg_terminate_backend(pg_stat_activity.pid)
      FROM pg_stat_activity
      WHERE datname = 'lifespan_dashboard' AND pid <> pg_backend_pid();
    `).catch(() => {});
    
    await client.query(`DROP DATABASE IF EXISTS lifespan_dashboard`);
    await client.query(`CREATE DATABASE lifespan_dashboard`);
    console.log('✓ Database created');
    
    // Connect to new database
    const newPool = new Pool({
      user: 'postgres',
      host: 'localhost',
      database: 'lifespan_dashboard',
      password: '8547',
      port: 5432,
    });
    
    const newClient = await newPool.connect();
    
    // Create table
    await newClient.query(`
      CREATE TABLE IF NOT EXISTS life_expectancy (
        id SERIAL PRIMARY KEY,
        country VARCHAR(100) NOT NULL UNIQUE,
        life_expectancy DECIMAL(4,1) NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✓ Table created');
    
    // Insert seed data
    const countries = [
      { country: 'World Average', life_expectancy: 73.4 },
      { country: 'Kazakhstan', life_expectancy: 74.4 },
      { country: 'USA', life_expectancy: 77.3 },
      { country: 'Germany', life_expectancy: 81.6 },
      { country: 'Japan', life_expectancy: 84.8 },
      { country: 'Russia', life_expectancy: 71.6 },
      { country: 'China', life_expectancy: 78.6 },
      { country: 'India', life_expectancy: 70.1 },
      { country: 'Brazil', life_expectancy: 74.0 },
      { country: 'UK', life_expectancy: 81.3 },
      { country: 'France', life_expectancy: 82.5 },
      { country: 'Canada', life_expectancy: 82.8 },
      { country: 'Australia', life_expectancy: 83.3 },
      { country: 'Spain', life_expectancy: 83.5 },
      { country: 'Italy', life_expectancy: 83.6 },
      { country: 'Sweden', life_expectancy: 83.5 },
      { country: 'Norway', life_expectancy: 83.2 },
      { country: 'Switzerland', life_expectancy: 84.0 },
      { country: 'Singapore', life_expectancy: 84.1 },
      { country: 'South Korea', life_expectancy: 84.1 },
      { country: 'Turkey', life_expectancy: 78.5 },
      { country: 'Poland', life_expectancy: 77.7 },
      { country: 'Ukraine', life_expectancy: 71.3 },
      { country: 'Belarus', life_expectancy: 73.2 },
      { country: 'Uzbekistan', life_expectancy: 73.8 },
      { country: 'Kyrgyzstan', life_expectancy: 71.9 },
      { country: 'Tajikistan', life_expectancy: 71.6 },
      { country: 'Turkmenistan', life_expectancy: 68.2 },
      { country: 'Georgia', life_expectancy: 77.2 },
    ];
    
    for (const c of countries) {
      await newClient.query(
        `INSERT INTO life_expectancy (country, life_expectancy) VALUES ($1, $2) ON CONFLICT (country) DO UPDATE SET life_expectancy = EXCLUDED.life_expectancy`,
        [c.country, c.life_expectancy]
      );
    }
    console.log(`✓ Inserted ${countries.length} countries`);
    
    // Verify
    const result = await newClient.query('SELECT COUNT(*) as cnt FROM life_expectancy');
    console.log(`Total records: ${result.rows[0].cnt}`);
    
    newClient.release();
    await newPool.end();
    
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

setup();