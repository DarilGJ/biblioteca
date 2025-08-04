const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000

var corsOptions = {
    origin: 'http://localhost:3000'
};

app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const db = require('./app/models');
db.sequelize.sync();

app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the server!' });
});

require('./app/routes/libro.route')(app);
require('./app/routes/estudiante.route')(app);
require('./app/routes/prestamo.route')(app);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});