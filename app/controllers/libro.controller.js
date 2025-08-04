const db = require('../models');
const Libro = db.libro;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.titulo) {
        return res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    const libro = {
        titulo: req.body.titulo,
        autor: req.body.autor,
        fecha_publicacion: req.body.fecha_publicacion,
        genero: req.body.genero,
        estado: req.body.estado ? req.body.estado : true
    };
    Libro.create(libro)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while creating the Libro."
            });
        });
};

exports.findAll = (req, res) => {
    const titulo = req.query.titulo;
    var condition = titulo ? { titulo: { [Op.like]: `%${titulo}%` } } : null;
    Libro.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Some error occurred while retrieving libros."
            });
        });
};

exports.findOne = (req, res) => {
    const id = req.params.id;
    Libro.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `Cannot find Libro with id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Libro with id=" + id
            });
        });
}

exports.update = (req, res) => {
    const id = req.params.id;
    Libro.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Libro was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Libro with id=${id}. Maybe Libro was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Libro with id=" + id
            });
        });
};

exports.delete = (req, res) => {
    const id = req.params.id;
    Libro.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Libro was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Libro with id=${id}. Maybe Libro was not found!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Libro with id=" + id
            });
        });
}

