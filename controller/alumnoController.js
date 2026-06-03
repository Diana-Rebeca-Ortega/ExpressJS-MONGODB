const Alumno = require('../model/alumnoModel');

// Obtener todos
exports.mostrarAlumnos = async (req, resp) => {
    try {
        const alumnos = await Alumno.find();
        resp.json(alumnos);
    } catch (error) {
        resp.status(500).send('Error en el servidor');
    }
};

// Crear uno nuevo (Alta)
exports.agregarAlumno = async (req, resp) => {
    try {
        const nuevoAlumno = new Alumno(req.body);
        await nuevoAlumno.save();
        resp.json(nuevoAlumno);
    } catch (error) {
        resp.status(400).send('Error al guardar');
    }
};

// Borrar un alumno (Baja)
exports.eliminarAlumno = async (req, resp) => {
    try {
        const alumno = await Alumno.findByIdAndDelete(req.params.id);
        if (!alumno) {
            return resp.status(404).json({ msg: 'Alumno no encontrado' });
        }
        resp.json({ msg: 'Alumno eliminado correctamente' });
    } catch (error) {
        resp.status(500).send('Error al eliminar');
    }
};

// Actualizar un alumno (Cambio)
exports.actualizarAlumno = async (req, resp) => {
    try {
        const alumnoActualizado = await Alumno.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true } 
        );
        resp.json(alumnoActualizado);
    } catch (error) {
        resp.status(500).send('Error al actualizar');
    }
};

// Obtener por ID (Para cargar datos al editar)
exports.mostrarAlumnoPorId = async (req, resp) => {
    try {
        const alumno = await Alumno.findById(req.params.id);
        if (!alumno) {
            return resp.status(404).json({ msg: 'Alumno no encontrado' });
        }
        resp.json(alumno);
    } catch (error) {
        resp.status(500).send('Error al obtener el alumno');
    }
};