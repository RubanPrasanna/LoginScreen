const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: '127.0.0.1',
  port: 3306,
  user: 'root',
  password: 'ruban%%2012!',
  database: 'users'
});

app.get('/users', (req, res) => {
  db.query('SELECT * FROM users', (err, result) => {
    if (err) res.status(500).send(err);
    else res.json(result);
  });
});

app.listen(3000, () => console.log('Server running on port 3000'));