const mysql = require('mysql2');

const conn = mysql.createConnection({
    host: 'localhost',
    user: 'todo_user',
    password: 'password',
    database: 'joga_mysql'
});

conn.connect((err) => {
    if (err) throw err;
    console.log('Connected to joga_mysql db');
});

module.exports = conn;