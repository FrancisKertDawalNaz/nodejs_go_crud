const express = require('express');
const router = express.Router();
const db = require('./db'); 

router.get('/users', (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
        res.json(results);
    });
});

router.post('/users', (req, res) => {
    const { name, email } = req.body;
    db.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email], (err, results) => {
        res.json({ id: results.insertId, name, email });
    });
});




module.exports = router;