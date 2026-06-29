import { useEffect, useState } from 'react';
import api from './api/axios';

import AppointmentList from './components/AppointmentList';
import AppointmentDetail from './components/AppointmentDetail';

import './App.css';

function App() {
  const [turnos, setTurnos] = useState([]);

  const [turnoSeleccionado, setTurnoSeleccionado] = useState(null);

  const [loading, setLoading] = useState(true);


  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTurnos = async () => {
      try {
        setLoading(true);

        const response = await api.get('/turnos');

        setTurnos(response.data.data);
      } catch (err) {
        console.log(err);
        setError('Error al cargar turnos');
      } finally {
        setLoading(false);
      }
    };

    fetchTurnos();
  }, []);

  const handleSelectTurno = async (id) => {
    try {
      const response = await api.get(`/turnos/${id}`);
      setTurnoSeleccionado(response.data.data);
    } catch (err) {
      console.log(err);
      setError('Error al cargar detalle del turno');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Clínica Veterinaria</h1>

      {loading && <p>Cargando turnos...</p>}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <AppointmentList
        turnos={turnos}
        onSelectTurno={handleSelectTurno}
      />

      <AppointmentDetail turno={turnoSeleccionado} />
    </div>
  );
}

export default App;