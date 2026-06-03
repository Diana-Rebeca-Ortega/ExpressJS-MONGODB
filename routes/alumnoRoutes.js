const express = require('express');
const router = express.Router();
const alumnoController = require('../controller/alumnoController');

router.get('/', alumnoController.mostrarAlumnos);
router.post('/', alumnoController.agregarAlumno);
router.put('/:id', alumnoController.actualizarAlumno);  
router.delete('/:id', alumnoController.eliminarAlumno); 
router.get('/:id', alumnoController.mostrarAlumnoPorId);

module.exports = router;