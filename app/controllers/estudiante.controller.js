const db = require('../models');
const Estudiante = db.estudiante;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({
            message: "El nombre no puede estar vacío!"
        });
        return;
    }
    const estudiante = {
        nombre: req.body.nombre,
        carnet: req.body.carnet,
        correo: req.body.correo
    };

    Estudiante.create(estudiante)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ha ocurrido un error al crear el estudiante."
            });
        });
};

exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { nombre: { [Op.like]: `%${nombre}%` } } : null;
    Estudiante.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ha ocurrido un error al recuperar los estudiantes."
            });
        });
}

exports.findOne = (req, res) => {
    const id = req.params.id;
    Estudiante.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `No se encontró el estudiante con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ha ocurrido un error al recuperar el estudiante."
            });
        });
}

    exports.update = (req, res) => {
    const id = req.params.id;
    Estudiante.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "El estudiante fue actualizado exitosamente."
                });
            } else {
                res.send({
                    message: `No se pudo actualizar el estudiante con id=${id}. Puede que no exista o los datos no hayan cambiado.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ha ocurrido un error al actualizar el estudiante."
            });
        });
};

exports.delete = (req, res) => {
    const id = req.params.id;
    Estudiante.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "El estudiante fue eliminado exitosamente."
                });
            } else {
                res.send({
                    message: `No se pudo eliminar el estudiante con id=${id}. Puede que no exista.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ha ocurrido un error al eliminar el estudiante."
            });
        });
}
