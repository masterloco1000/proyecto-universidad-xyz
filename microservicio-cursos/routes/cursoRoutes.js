const express = require('express');
const router = express.Router();
const cursoController = require('../controllers/cursoController');

router.post('/registrar', cursoController.registrarCurso);
router.get('/', cursoController.listarCursos);            // GET http://localhost:3002/api/cursos/
router.get('/:codigo', cursoController.consultarCurso);   // GET http://localhost:3002/api/cursos/SU_CODIGO
router.put('/:codigo', cursoController.actualizarCurso);
router.delete('/:codigo', cursoController.eliminarCurso);

module.exports = router;