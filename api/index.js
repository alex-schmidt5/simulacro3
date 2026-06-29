    require('dotenv').config();

    const app = require('./src/app');
    const sequelize = require('./src/config/database');

    require('./src/models/turno.model');

    const PORT = process.env.PORT || 3000;

    sequelize
    .authenticate()
    .then(() => {
        console.log('Conexión a la base de datos OK');

        return sequelize.sync({ force: true }) 
    })
    .then(() => {
        console.log('Modelos sincronizados con la base de datos');

        app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.log('Error de conexión o sync:', err);
    });