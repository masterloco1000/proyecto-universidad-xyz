const express = require('express');
const router = express.Router();
const estudianteController = require('../controllers/estudianteController');

router.post('/registrar', estudianteController.registrarEstudiante);
router.get('/', estudianteController.listarEstudiantes);            // GET http://localhost:3001/api/estudiantes/
router.get('/:codigo', estudianteController.consultarEstudiante);   // GET http://localhost:3001/api/estudiantes/SU_CODIGO
router.put('/:codigo', estudianteController.actualizarEstudiante);
router.delete('/:codigo', estudianteController.eliminarEstudiante);

module.exports = router;