module.exports = (sequelize, Sequelize) => {
    const Libro = sequelize.define("libro", {
        titulo: {
            type: Sequelize.STRING,
            allowNull: false
        },
        autor: {
            type: Sequelize.STRING,
            allowNull: false
        },
        fecha_publicacion: {
            type: Sequelize.DATE,
            allowNull: false
        },
        genero: {
            type: Sequelize.STRING,
            allowNull: false
        },
        estado: {
            type: Sequelize.BOOLEAN,
            defaultValue: true,
            allowNull: false
        }
    },
    {
        underscored: true,
    }
    );

    return Libro;
}