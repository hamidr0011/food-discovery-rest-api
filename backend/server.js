const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const app = express();
app.use(cors());

const PORT = 5005;
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'task_05_food_home_filter',
});

app.get('/restaurants', async (req, res) => {
  const [rows] = await pool.query('SELECT id, name, cuisine, rating FROM restaurants ORDER BY rating DESC');
  res.json(rows);
});

app.listen(PORT, () => console.log(`Task 5 API running on ${PORT}`));



