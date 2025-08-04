const db = require('../models');
const Prestamo = db.prestamo;
const Op = db.Sequelize.Op;

exports.asignarPrestamo = async (req, res) => {
    // Validar la solicitud
    try {
        const libroId = req.body.id_libro;
        const estudianteId = req.body.id_estudiante;

        if (!req.body.id_libro || !req.body.id_estudiante) {
            res.status(400).send({
                message: "El libro y estudiante son requeridos."
            });
        }

        // Verificar si el libro existe 
        const libro = await db.libro.findByPk(libroId);
        if (!libro) {
            return res.status(404).send({
                message: `El libro con id=${libroId} no existe.`
            });
        }
        // Verificar disponibilidad del libro
        if (!libro.estado) {
            return res.status(400).send({
                message: `El libro "${libro.titulo}" no está disponible para préstamo.`
            });
        }
        // Verificar si el estudiante existe
        const estudiante = await db.estudiante.findByPk(estudianteId);
        if (!estudiante) {
            return res.status(404).send({
                message: `El estudiante con id=${estudianteId} no existe.`
            });
        }

        // Crear un nuevo préstamo
        const prestamo = {
            id_libro: req.body.id_libro,
            id_estudiante: req.body.id_estudiante,
            fecha_prestamo: new Date(),
            fecha_devolucion: null
        };

        const nuevoPrestamo = await Prestamo.create(prestamo);

        // Marcar el libro como no disponible
        await db.libro.update(
            { estado: false },
            { where: { id: libroId } }
        );

        res.status(201).send({
            message: `Préstamo asignado exitosamente: "${ libro.titulo }" para: "${estudiante.nombre}`,
            prestamo: nuevoPrestamo
        });
        

    } catch(err) {
            res.status(500).send({
                message: err.message || "Ha ocurrido un error al asignar el préstamo."
            });
        };
};

exports.devolverLibro = async (req, res) => {
    try {
        const prestamoId = req.params.id;

        // Buscar el préstamo
        const prestamo = await db.prestamo.findByPk(prestamoId);

        if (!prestamo) {
            return res.status(404).send({
                message: `Préstamo con ID ${prestamoId} no encontrado.`
            });
        }

        if (prestamo.fecha_devolucion) {
            return res.status(400).send({
                message: "Este libro ya fue devuelto."
            });
        }

        // Actualizar préstamo
        prestamo.fecha_devolucion = req.body?.fecha_devolucion || new Date();
        await prestamo.save();

        // Actualizar libro
        const libro = await db.libro.findByPk(prestamo.id_libro);
        if (libro) {
            libro.estado = true;  // Asegúrate que el campo sea 'disponible'
            await libro.save();
        }

        res.send({
            message: "Libro devuelto exitosamente.",
            data: {
                prestamoId: prestamo.id,
                libroId: prestamo.id_libro,
                estudianteId: prestamo.id_estudiante,
                fechaDevolucion: prestamo.fecha_devolucion
            }
        });

    } catch (err) {
        console.error('Error en devolverLibro:', err);
        res.status(500).send({
            success: false,
            message: "Error interno del servidor."
        });
    }
};  

exports.consultarPrestamosEstudiante = async (req, res) => {
    try {
        const estudianteId = req.params.id;

        // Verificar estudiante
        const estudiante = await db.estudiante.findByPk(estudianteId, {
            attributes: ['id', 'nombre', 'carnet', 'correo']
        });

        if (!estudiante) {
            return res.status(404).send({
                message: `Estudiante con ID ${estudianteId} no encontrado.`
            });
        }

        // Consultar préstamos activos (sin devolver)
        const prestamosActivos = await db.prestamo.findAll({
            where: {
                id_estudiante: estudianteId,
                fecha_devolucion: null
            },
            include: [{
                model: db.libro,
                as: 'libro', // Asegúrate de que esta asociación esté definida correctamente
                attributes: ['id', 'titulo', 'autor', 'genero'],
                required: true // Esto asegura que solo traiga préstamos con libros válidos
            }],
            order: [['fecha_prestamo', 'DESC']]
        });

        // Formatear la respuesta
        const librosEnPrestamo = prestamosActivos.map(prestamo => ({
            id_prestamo: prestamo.id,
            fecha_prestamo: prestamo.fecha_prestamo,
            libro: prestamo.libro
        }));

        res.status(200).send({
            data: {
                estudiante,
                librosEnPrestamo,
                cantidadLibrosPrestados: prestamosActivos.length,
                puedeTomarMasLibros: prestamosActivos.length < 3 // Máximo 3 libros
            },
            message: prestamosActivos.length > 0
                ? `${estudiante.nombre} tiene ${prestamosActivos.length} libro(s) en préstamo`
                : `${estudiante.nombre} no tiene libros en préstamo actualmente`
        });

    } catch (err) {
        res.status(500).send({
            message: "Error interno del servidor al consultar préstamos."
        });
    };
}
