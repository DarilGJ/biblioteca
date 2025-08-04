module.exports = (sequelize, Sequelize) => {
    const Estudiante = sequelize.define("estudiante", {
        nombre: {
            type: Sequelize.STRING,
            allowNull: false
        },
        carnet: {
            type: Sequelize.STRING,
            allowNull: false,
            unique: true
        },
        correo: {
            type: Sequelize.STRING,
            allowNull: false,
            unique: true
        }

    },
        {
            underscored: true,
        }
    );

    return Estudiante;
};
