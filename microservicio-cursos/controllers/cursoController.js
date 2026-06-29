const db = require('../config/db');

// 1. Registrar Curso
const registrarCurso = async (req, res) => {
    const { codigo, nombre, creditos, docente } = req.body;

    if (!codigo || !nombre || !creditos || !docente) {
        return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
    }

    try {
        const sql = 'CALL sp_registrar_curso(?, ?, ?, ?)';
        await db.query(sql, [codigo, nombre, creditos, docente]);
        res.status(201).json({
            mensaje: '✓ Curso registrado con éxito a través del procedimiento almacenado.',
            datos: { codigo, nombre, creditos, docente }
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'El código de este curso ya está registrado.' });
        }
        console.error(error);
        res.status(500).json({ error: 'Error interno en el servidor.' });
    }
};

// 2. Listar todos los cursos
const listarCursos = async (req, res) => {
    try {
        const [resultado] = await db.query('CALL sp_listar_cursos()');
        res.status(200).json(resultado[0]);
    } catch (error) {
        console.error('Error al listar cursos:', error);
        res.status(500).json({ error: 'Error al obtener el listado de cursos.' });
    }
};

// 3. Consultar un curso por Código
const consultarCurso = async (req, res) => {
    const { codigo } = req.params;
    try {
        const [resultado] = await db.query('CALL sp_consultar_curso(?)', [codigo]);
        
        if (resultado[0].length === 0) {
            return res.status(404).json({ error: 'Curso no encontrado.' });
        }
        
        res.status(200).json(resultado[0][0]);
    } catch (error) {
        console.error('Error al consultar curso:', error);
        res.status(500).json({ error: 'Error al buscar el curso.' });
    }
};

// 4. Actualizar datos de un curso
const actualizarCurso = async (req, res) => {
    const { codigo } = req.params;
    const { nombre, creditos, docente } = req.body;
    try {
        const sql = 'CALL sp_actualizar_curso(?, ?, ?, ?)';
        await db.query(sql, [codigo, nombre, creditos, docente]);
        res.status(200).json({ mensaje: '✓ Curso actualizado con éxito.', datos: { codigo, nombre, creditos, docente } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al actualizar el curso.' });
    }
};

// 5. Eliminar un curso
const eliminarCurso = async (req, res) => {
    const { codigo } = req.params;
    try {
        await db.query('CALL sp_eliminar_curso(?)', [codigo]);
        res.status(200).json({ mensaje: `✓ Curso con código ${codigo} eliminado correctamente.` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al eliminar el curso.' });
    }
};

module.exports = { registrarCurso, listarCursos, consultarCurso, actualizarCurso, eliminarCurso };