const express = require('express');
const router = express.Router();

const {
    obtenerTurnos,
    obtenerTurnoPorId,
} = require('../controllers/turnos.controller');

router.get('/turnos', obtenerTurnos);
router.get('/turnos/:id', obtenerTurnoPorId);

module.exports = router;