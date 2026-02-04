const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user:'root',
    password: '',
    database: 'intern_db'
})

module.exports = db;