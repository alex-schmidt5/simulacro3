    const express = require('express');
    const cors = require('cors');

    const TurnoRoutes = require('./routes/turnos.routes');

    const app = express();

    app.use(cors());
    app.use(express.json());
    app.use('/api', TurnoRoutes);

    // ruta de prueba
    app.get('/', (req, res) => {
    res.json({ estado: true, mensaje: 'API funcionando' });
    });

    module.exports = app;