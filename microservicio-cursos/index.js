const express = require('express');
const cors = require('cors');
require('dotenv').config();

const cursoRoutes = require('./routes/cursoRoutes');

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

// Enlazar las rutas
app.use('/api/cursos', cursoRoutes);

app.get('/', (req, res) => {
    res.send('🚀 Microservicio de Cursos funcionando correctamente.');
});

app.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(`🚀 Servidor de Cursos en http://localhost:${PORT}`);
    console.log(`==================================================`);
});