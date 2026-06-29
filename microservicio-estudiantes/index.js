const express = require('express');
const cors = require('cors');
require('dotenv').config();

const estudianteRoutes = require('./routes/estudianteRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares globales
app.use(cors());
app.use(express.json()); // Permite que el servidor entienda datos en formato JSON

// Rutas del microservicio
app.use('/api/estudiantes', estudianteRoutes);

// Ruta base de prueba para verificar que el microservicio esté vivo
app.get('/', (req, res) => {
    res.send('🚀 Microservicio de Estudiantes funcionando correctamente.');
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`==================================================`);
});