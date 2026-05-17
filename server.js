const express = require('express');
const todoRouter = require('./routes/todo.routes');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(express.json());
app.use('/', todoRouter);

const PORT = process.env.PORT || 5000;
const db = require('./db');

db.query(`
  CREATE TABLE IF NOT EXISTS todo (
    id SERIAL PRIMARY KEY,
    task TEXT
  );
`)
.then(() => console.log('Todo table created'))
.catch(err => console.log(err));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});