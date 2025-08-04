const dbConfig = require('../config/db.config.js');
const Sequelize = require('sequelize');

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
    host: dbConfig.HOST,
    dialect: dbConfig.dialect,

    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false // Cambia esto según tus necesidades de seguridad
        }
    },

    pool: {
        max: dbConfig.pool.max,
        min: dbConfig.pool.min,
        acquire: dbConfig.pool.acquire,
        idle: dbConfig.pool.idle
    }
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;
db.libro = require('./libro.model.js')(sequelize, Sequelize);
db.estudiante = require('./estudiante.model.js')(sequelize, Sequelize);
db.prestamo = require('./prestamo.model.js')(sequelize, Sequelize);

// Relaciones
db.estudiante.hasMany(db.prestamo, {
    foreignKey: 'id_estudiante',
    as: 'prestamos'
});
db.prestamo.belongsTo(db.estudiante, {
    foreignKey: 'id_estudiante',
    as: 'estudiante'
});


db.libro.hasMany(db.prestamo, {
    foreignKey: 'id_libro',
    as: 'prestamos'
});
db.prestamo.belongsTo(db.libro, {
    foreignKey: 'id_libro',
    as: 'libro'
});


module.exports = db;