import AppintmentItem from "./AppointmentItem";

function AppointmentList({ turnos, onSelectTurno }) {
    return (
        <div>
            <h2>Turnos del dia</h2>

            {turnos.length === 0 ? (
                <p>No hay turnos disponibles.</p>
            ) : (
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                    {turnos.map((turno) => (
                        <AppintmentItem key={turno.id} turno={turno} onSelect={onSelectTurno} />
                    ))}
                </ul>
            )
        }

        </div>
    );
}

export default AppointmentList;