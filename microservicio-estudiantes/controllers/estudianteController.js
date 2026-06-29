const db = require('../config/db');

// 1. Registrar Estudiante
const registrarEstudiante = async (req, res) => {
    const { codigo, nombres, apellidos, correo, carrera } = req.body;

    if (!codigo || !nombres || !apellidos || !correo || !carrera) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
    }

    try {
        const sql = 'CALL sp_registrar_estudiante(?, ?, ?, ?, ?)';
        await db.query(sql, [codigo, nombres, apellidos, correo, carrera]);
        res.status(201).json({
            mensaje: '✓ Estudiante registrado con éxito a través del procedimiento almacenado.',
            datos: { codigo, nombres, apellidos, correo, carrera }
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'El código o correo ya está registrado.' });
        }
        console.error(error);
        res.status(500).json({ error: 'Error interno en el servidor.' });
    }
};

// 2. Listar todos los estudiantes
const listarEstudiantes = async (req, res) => {
    try {
        const [resultado] = await db.query('CALL sp_listar_estudiantes()');
        res.status(200).json(resultado[0]);
    } catch (error) {
        console.error('Error al listar estudiantes:', error);
        res.status(500).json({ error: 'Error al obtener el listado de estudiantes.' });
    }
};

// 3. Consultar un estudiante por Código
const consultarEstudiante = async (req, res) => {
    const { codigo } = req.params;
    try {
        const [resultado] = await db.query('CALL sp_consultar_estudiante(?)', [codigo]);
        
        if (resultado[0].length === 0) {
            return res.status(404).json({ error: 'Estudiante no encontrado.' });
        }
        
        res.status(200).json(resultado[0][0]);
    } catch (error) {
        console.error('Error al consultar estudiante:', error);
        res.status(500).json({ error: 'Error al buscar el estudiante.' });
    }
};

// 4. Actualizar datos de un estudiante
const actualizarEstudiante = async (req, res) => {
    const { codigo } = req.params;
    const { nombres, apellidos, correo, carrera } = req.body;
    try {
        const sql = 'CALL sp_actualizar_estudiante(?, ?, ?, ?, ?)';
        await db.query(sql, [codigo, nombres, apellidos, correo, carrera]);
        res.status(200).json({ mensaje: '✓ Estudiante actualizado con éxito.', datos: { codigo, nombres, apellidos, correo, carrera } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al actualizar el estudiante.' });
    }
};

// 5. Eliminar un estudiante
const eliminarEstudiante = async (req, res) => {
    const { codigo } = req.params;
    try {
        await db.query('CALL sp_eliminar_estudiante(?)', [codigo]);
        res.status(200).json({ mensaje: `✓ Estudiante con código ${codigo} eliminado correctamente.` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al eliminar el estudiante.' });
    }
};

module.exports = { registrarEstudiante, listarEstudiantes, consultarEstudiante, actualizarEstudiante, eliminarEstudiante };