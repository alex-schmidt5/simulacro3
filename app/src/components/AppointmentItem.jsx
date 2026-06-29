function AppintmentItem({ turno, onSelect }) {
    return (
        <li
            onClick={() => onSelect(turno.id)}
            style={{
                cursor: 'pointer',
                padding: '10px',
                borderBottom: '1px solid #ccc',
                marginBottom: '8px',
                backgroundColor: '#f9f9f9',
                borderRadius: '4px',
            }}
        >
            <strong>{turno.mascota}</strong>
            <br />
            <span>Hora: {turno.hora}</span>
            </li>
    );
}

export default AppintmentItem;