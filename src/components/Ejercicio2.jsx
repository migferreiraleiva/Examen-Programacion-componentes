import React, { useState, useEffect, useRef } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';

function Ejercicio2() {
  // 1. formulario
  const [nombre, setNombre] = useState('');
  const [plato, setPlato] = useState('');
  const [estrellas, setEstrellas] = useState('5');
  const [comentario, setComentario] = useState('');

  const [resenas, setResenas] = useState([]);
  const [guardando, setGuardando] = useState(false);
  const [mensajeEstado, setMensajeEstado] = useState('');
  const [, forceUpdate] = useState(0);

  // 2. Config validator
  const validator = useRef(
    new SimpleReactValidator({
      messages: {
        required: 'Este campo es obligatorio.',
        min: 'Debe tener al menos :min caracteres.'
      }
    })
  );

  // 3 y 4. Conexión a Firebase / Firestore Database
  const obtenerResenasFirestore = async () => {
    try {
      const snapshot = await getDocs(collection(db, 'resenas_comidas'));
      const datos = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data()
      }));
      setResenas(datos);
    } catch (error) {
      console.error('Error al leer Firestore:', error);
    }
  };

  useEffect(() => {
    obtenerResenasFirestore();
  }, []);

  const guardarEnFirestore = async (e) => {
    e.preventDefault();
    setMensajeEstado('');

    if (!validator.current.allValid()) {
      validator.current.showMessages();
      forceUpdate((n) => n + 1);
      return;
    }

    setGuardando(true);
    try {
      await addDoc(collection(db, 'resenas_comidas'), {
        nombre: nombre.trim(),
        plato: plato.trim(),
        estrellas: Number(estrellas),
        comentario: comentario.trim(),
        fecha: new Date().toLocaleString('es-CL')
      });

      setNombre('');
      setPlato('');
      setEstrellas('5');
      setComentario('');
      validator.current.hideMessages();
      setMensajeEstado('Reseña guardada correctamente en Firestore Database.');
      await obtenerResenasFirestore();
    } catch (error) {
      console.error('Error al guardar en Firestore:', error);
      setMensajeEstado('Ocurrió un error al guardar en Firestore Database.');
    } finally {
      setGuardando(false);
    }
  };

  const borrarResena = async (id) => {
    await deleteDoc(doc(db, 'resenas_comidas', id));
    await obtenerResenasFirestore();
  };

  const pintarEstrellas = (cantidad) => {
    const num = Number(cantidad) || 5;
    return '★'.repeat(num) + '☆'.repeat(Math.max(0, 5 - num));
  };

  return (
    <div className="container my-4">
      <div className="card border-0 shadow">
        <div className="card-header bg-danger text-white d-flex justify-content-between align-items-center py-3">
          <h4 className="mb-0 fw-semibold">Ejercicio 2 · Reseñas de Comidas y Firestore</h4>
          <span className="badge bg-warning text-dark">{resenas.length} reseñas</span>
        </div>

        <div className="card-body bg-light">
          {mensajeEstado && <div className="alert alert-success py-2">{mensajeEstado}</div>}

          <form onSubmit={guardarEnFirestore} className="bg-white p-3 rounded shadow-sm mb-4">
            <div className="row g-3">
              <div className="col-md-5">
                <label className="form-label fw-medium">Nombre</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej: Miguel"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
                <div className="text-danger small mt-1">
                  {validator.current.message('nombre', nombre, 'required|min:2')}
                </div>
              </div>

              <div className="col-md-4">
                <label className="form-label fw-medium">Comida o Plato</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej: Empanada de Pino al Horno"
                  value={plato}
                  onChange={(e) => setPlato(e.target.value)}
                />
                <div className="text-danger small mt-1">
                  {validator.current.message('plato', plato, 'required|min:2')}
                </div>
              </div>

              <div className="col-md-3">
                <label className="form-label fw-medium">Estrellas</label>
                <select
                  className="form-select"
                  value={estrellas}
                  onChange={(e) => setEstrellas(e.target.value)}
                >
                  <option value="5">5 estrellas ★★★★★</option>
                  <option value="4">4 estrellas ★★★★☆</option>
                  <option value="3">3 estrellas ★★★☆☆</option>
                  <option value="2">2 estrellas ★★☆☆☆</option>
                  <option value="1">1 estrella ★☆☆☆☆</option>
                </select>
                <div className="text-danger small mt-1">
                  {validator.current.message('estrellas', estrellas, 'required')}
                </div>
              </div>
            </div>

            <div className="mt-3">
              <label className="form-label fw-medium">Reseña / Comentario</label>
              <textarea
                className="form-control"
                rows="3"
                placeholder="Ej: Muy rico esto, excelente sabor y porción 😋🔥"
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
              ></textarea>
              <div className="text-danger small mt-1">
                {validator.current.message('comentario', comentario, 'required|min:5')}
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-warning fw-semibold text-dark mt-3"
              disabled={guardando}
            >
              {guardando ? 'Guardando en Firestore...' : 'Guardar Reseña'}
            </button>
          </form>

          <h5 className="mb-3">Reseñas Guardadas en Firestore ({resenas.length})</h5>
          {resenas.length === 0 ? (
            <p className="text-muted">Aún no hay reseñas guardadas en Firestore.</p>
          ) : (
            <div className="list-group shadow-sm">
              {resenas.map((item) => (
                <div
                  key={item.id}
                  className="list-group-item d-flex justify-content-between align-items-start"
                >
                  <div>
                    <div className="d-flex align-items-center gap-2 flex-wrap">
                      <h6 className="mb-1">{item.nombre}</h6>
                      <span className="badge bg-dark">{item.plato}</span>
                      <span className="text-warning fs-6">{pintarEstrellas(item.estrellas)}</span>
                    </div>
                    <p className="mb-1">{item.comentario}</p>
                    <small className="text-secondary">{item.fecha}</small>
                  </div>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => borrarResena(item.id)}
                  >
                    Eliminar
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Ejercicio2;