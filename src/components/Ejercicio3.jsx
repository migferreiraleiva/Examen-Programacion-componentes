import React, { useState, useEffect } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { auth, db } from '../firebase';

function Ejercicio3() {
  const [usuario, setUsuario] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [esRegistro, setEsRegistro] = useState(false);
  const [errorAuth, setErrorAuth] = useState('');

  const [comprobanteNombre, setComprobanteNombre] = useState('');
  const [comprobanteData, setComprobanteData] = useState('');
  const [comprobanteTipo, setComprobanteTipo] = useState('');
  const [comprobantes, setComprobantes] = useState([]);
  const [subiendo, setSubiendo] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUsuario(user);
      if (user) {
        cargarComprobantes();
      }
    });
    return () => unsubscribe();
  }, []);

  const manejarAuth = async (e) => {
    e.preventDefault();
    setErrorAuth('');
    try {
      if (esRegistro) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      setEmail('');
      setPassword('');
    } catch (error) {
      setErrorAuth('Revisa tus credenciales o usa una contraseña de al menos 6 caracteres.');
    }
  };

  const cerrarSesion = async () => {
    await signOut(auth);
    setComprobantes([]);
  };

  const seleccionarComprobante = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 700000) {
      alert('El comprobante debe pesar menos de 700 KB.');
      e.target.value = '';
      return;
    }

    setComprobanteNombre(file.name);
    setComprobanteTipo(file.type);

    const reader = new FileReader();
    reader.onloadend = () => {
      setComprobanteData(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const cargarComprobantes = async () => {
    const querySnapshot = await getDocs(collection(db, 'comprobantes_pagos'));
    const lista = querySnapshot.docs.map((documento) => ({
      id: documento.id,
      ...documento.data()
    }));
    setComprobantes(lista);
  };

  const subirComprobante = async (e) => {
    e.preventDefault();
    if (!comprobanteData) return;

    setSubiendo(true);
    try {
      await addDoc(collection(db, 'comprobantes_pagos'), {
        nombre: comprobanteNombre,
        tipo: comprobanteTipo,
        contenido: comprobanteData,
        registradoPor: usuario.email,
        fechaRegistro: new Date().toLocaleString('es-CL')
      });
      setComprobanteNombre('');
      setComprobanteData('');
      setComprobanteTipo('');
      e.target.reset();
      cargarComprobantes();
    } catch (error) {
      alert('Error al guardar el comprobante.');
    }
    setSubiendo(false);
  };

  const eliminarComprobante = async (id) => {
    await deleteDoc(doc(db, 'comprobantes_pagos', id));
    cargarComprobantes();
  };

  return (
    <div className="container my-4">
      <div className="card border-0 shadow-lg overflow-hidden">
        <div className="card-header bg-dark text-white d-flex flex-wrap justify-content-between align-items-center gap-2 py-3 px-4">
          <div>
            <span className="badge bg-success me-2">Auth + Respaldo</span>
            <span className="h5 mb-0 fw-semibold align-middle">
              Ejercicio 3 · Gestión de Comprobantes
            </span>
          </div>

          {usuario && (
            <div className="d-flex align-items-center gap-2">
              <span className="small text-light opacity-75 d-none d-md-inline">
                {usuario.email}
              </span>
              <button
                className="btn btn-warning btn-sm fw-semibold text-dark"
                onClick={cerrarSesion}
              >
                Cerrar Sesión
              </button>
            </div>
          )}
        </div>

        <div className="card-body p-4" style={{ backgroundColor: '#f4f6f9' }}>
          {!usuario ? (
            <div className="row justify-content-center py-2">
              <div className="col-md-6 col-lg-5">
                <div className="bg-white p-4 rounded-3 shadow-sm border-top border-4 border-success">
                  <h5 className="mb-1 fw-bold">
                    {esRegistro ? 'Crear Cuenta Nueva' : 'Iniciar Sesión'}
                  </h5>
                  <p className="text-muted small mb-3">
                    {esRegistro
                      ? 'Registra un usuario para administrar comprobantes.'
                      : 'Ingresa con tu cuenta para ver y subir comprobantes.'}
                  </p>

                  {errorAuth && <div className="alert alert-danger py-2 small">{errorAuth}</div>}

                  <form onSubmit={manejarAuth}>
                    <div className="mb-3">
                      <label className="form-label fw-medium">Correo Electrónico</label>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="nombre@correo.cl"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label fw-medium">Contraseña</label>
                      <input
                        type="password"
                        className="form-control"
                        placeholder="Mínimo 6 caracteres"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                    <button type="submit" className="btn btn-success w-100 fw-semibold">
                      {esRegistro ? 'Registrarme' : 'Entrar'}
                    </button>
                  </form>

                  <hr className="my-3" />

                  <button
                    type="button"
                    className="btn btn-outline-dark btn-sm w-100"
                    onClick={() => setEsRegistro(!esRegistro)}
                  >
                    {esRegistro
                      ? '¿Ya tienes cuenta? Inicia sesión'
                      : '¿No tienes cuenta? Regístrate aquí'}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div>
              {/* Sección superior: listado de comprobantes */}
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0 fw-bold text-dark">Comprobantes Guardados</h5>
                <span className="badge bg-dark rounded-pill px-3 py-2">
                  {comprobantes.length} {comprobantes.length === 1 ? 'archivo' : 'archivos'}
                </span>
              </div>

              {comprobantes.length === 0 ? (
                <div className="alert alert-secondary bg-white border text-muted mb-4">
                  Aún no hay comprobantes guardados. Usa el formulario de abajo para agregar el primero.
                </div>
              ) : (
                <div className="row g-3 mb-4">
                  {comprobantes.map((item) => (
                    <div key={item.id} className="col-md-4">
                      <div className="card h-100 border-0 shadow-sm">
                        {item.tipo && item.tipo.startsWith('image/') && (
                          <img
                            src={item.contenido}
                            alt={item.nombre}
                            className="card-img-top"
                            style={{ height: '155px', objectFit: 'cover' }}
                          />
                        )}
                        <div className="card-body">
                          <h6 className="card-title text-truncate fw-semibold">{item.nombre}</h6>
                          <p className="card-text small text-muted mb-1">
                            Por: {item.registradoPor}
                          </p>
                          <p className="card-text small text-secondary mb-0">{item.fechaRegistro}</p>
                        </div>
                        <div className="card-footer bg-white border-0 pt-0 d-flex justify-content-end gap-2">
                          <a
                            href={item.contenido}
                            download={item.nombre}
                            className="btn btn-success btn-sm"
                          >
                            Descargar
                          </a>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => eliminarComprobante(item.id)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Sección inferior: formulario para cargar nuevo comprobante */}
              <div className="bg-white p-3 p-md-4 rounded-3 shadow-sm border-start border-4 border-warning">
                <h6 className="fw-bold mb-2">Subir Nuevo Comprobante</h6>
                <form onSubmit={subirComprobante} className="row g-3 align-items-center">
                  <div className="col-md-8">
                    <input
                      type="file"
                      className="form-control"
                      onChange={seleccionarComprobante}
                      required
                    />
                    <small className="text-muted">
                      Máximo 700 KB (imágenes o documentos).
                    </small>
                  </div>
                  <div className="col-md-4 d-grid">
                    <button
                      type="submit"
                      className="btn btn-warning fw-semibold text-dark"
                      disabled={subiendo || !comprobanteData}
                    >
                      {subiendo ? 'Guardando...' : '+ Guardar Comprobante'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Ejercicio3;