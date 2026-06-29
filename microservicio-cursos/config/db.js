const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const promisePool = pool.promise();

promisePool.getConnection()
    .then(connection => {
        console.log('✓ Conexión exitosa a la base de datos MySQL (db_cursos).');
        connection.release();
    })
    .catch(err => {
        console.error('✗ Error crítico en Microservicio Cursos:', err.message);
    });

module.exports = promisePool;