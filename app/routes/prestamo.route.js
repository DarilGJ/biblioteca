module.exports = app => {
    const prestamos = require("../controllers/prestamo.controller.js");
    var router = require("express").Router();
    // Crear un nuevo préstamo
    router.post("/", prestamos.asignarPrestamo);
    // Devolver un libro
    router.post("/devolver/:id", prestamos.devolverLibro);
    // Consultar préstamo estudiante
    router.get("/estudiante/:id", prestamos.consultarPrestamosEstudiante);


    app.use('/api/prestamos', router);
}