module.exports = (sequelize, Sequelize) => {
    const Prestamo = sequelize.define("prestamo", {
        id_libro: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'libros',
                key: 'id'
            }
        },
        id_estudiante: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'estudiantes',
                key: 'id'
            }
        },
        fecha_prestamo: {
            type: Sequelize.DATE,
            allowNull: false
        },
        fecha_devolucion: {
            type: Sequelize.DATE,
            allowNull: true
        }
    },
        {
            underscored: true,
        }
    );
    return Prestamo;
};