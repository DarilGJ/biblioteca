module.exports = (app) => {
    const libro = require('../controllers/libro.controller.js');
    var router = require('express').Router();
    // Create a new Libro
    router.post('/', libro.create);
    // Retrieve all Libros
    router.get('/', libro.findAll);
    // Retrieve a single Libro with id
    router.get('/:id', libro.findOne);
    // Update a Libro with id
    router.put('/:id', libro.update);
    // Delete a Libro with id
    router.delete('/:id', libro.delete);
    app.use('/api/libros', router);
}