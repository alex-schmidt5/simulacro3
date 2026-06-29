function AppointmentDetail({ turno }) {
    if (!turno) {
        return <p>Seleccione un turno para ver los detalles.</p>;
    }

    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '4px' }}>
            <h3>Detalles del Turno</h3>
            <p><strong>Mascota:</strong> {turno.mascota}</p>
            <p><strong>Especie:</strong> {turno.especie}</p>
            <p><strong>Propietario:</strong> {turno.propietario}</p>
            <p><strong>Veterinario:</strong> {turno.veterinario}</p>
            <p><strong>Hora:</strong> {turno.hora}</p>
            <p><strong>Motivo:</strong> {turno.motivo}</p>
        </div>
    );
}

export default AppointmentDetail;