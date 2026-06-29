const mysql = require('mysql2');
require('dotenv').config();

// Crear un pool de conexiones (más eficiente para producción)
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

// Convertir el pool para usar promesas (async/await)
const promisePool = pool.promise();

// Probar la conexión inmediatamente al iniciar
promisePool.getConnection()
    .then(connection => {
        console.log('✓ Conexión exitosa a la base de datos MySQL (db_estudiantes).');
        connection.release();
    })
    .catch(err => {
        console.error('✗ Error crítico al conectar a MySQL:', err.message);
    });

module.exports = promisePool;