const Turno = require('../models/turno.model');

const obtenerTurnos = async (req, res) => {
    try {
        const turnos = await Turno.findAll();

        res.status(200).json({
            estado: true,
            data: turnos,
        });
        } catch (error) {
        console.error('Error al obtener los turnos:', error);
        res.status(500).json({
            estado: false,
            mensaje: 'Error al obtener los turnos',
        });
    }
};

const obtenerTurnoPorId = async (req, res) => {
    try {
        const { id } = req.params;

        const turno = await Turno.findByPk(id);

        if (!turno) {
            return res.status(404).json({
                estado: false,
                mensaje: 'Turno no encontrado',
            });
        }
        res.status(200).json({
            estado: true,
            data: turno,
        });
    } catch (error) {
        console.error('Error al obtener el turno:', error);
        res.status(500).json({
            estado: false,
            mensaje: 'Error al obtener el turno',
        });
    }


};

module.exports = {
    obtenerTurnos,
    obtenerTurnoPorId,
};