const express = require('express');
const db = require('../db');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const data = await db.query('SELECT * FROM todo ORDER BY id ASC;');
    res.status(200).json({ todo: data.rows });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', async (req, res) => {
  const { task } = req.body;

  try {
    const data = await db.query(
      'INSERT INTO todo (task) VALUES ($1);',
      [task]
    );

    res.status(200).json({ message: `${data.rowCount} row inserted.` });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/', async (req, res) => {
  const { id } = req.body;

  try {
    const data = await db.query('SELECT * FROM todo WHERE id = $1;', [id]);

    if (data.rows.length === 0) {
      res.status(404).json({ message: 'there no such task' });
    } else {
      const result = await db.query('DELETE FROM todo WHERE id = $1;', [id]);
      res.status(200).json({ message: `${result.rowCount} row was deleted.` });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;