const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'lifespan_dashboard',
  password: '8547',
  port: 5432,
});

app.get('/api/stats/life-expectancy', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM life_expectancy ORDER BY country');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching life expectancy:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/stats/life-expectancy/:country', async (req, res) => {
  try {
    const { country } = req.params;
    const result = await pool.query(
      'SELECT * FROM life_expectancy WHERE LOWER(country) = LOWER($1)',
      [country]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Country not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error fetching country:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});