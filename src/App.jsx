import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Ejercicio1 from './components/Ejercicio1';
import Ejercicio2 from './components/Ejercicio2';
import Ejercicio3 from './components/Ejercicio3';

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div className="container">
          <NavLink className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
            <span>Examen Final · HexaWeb</span>
            <span className="badge bg-warning text-dark fs-6">React</span>
          </NavLink>

          <div className="navbar-nav gap-1">
            <NavLink
              className={({ isActive }) =>
                `nav-link px-3 rounded ${isActive ? 'active bg-dark fw-semibold' : ''}`
              }
              to="/"
            >
              Ej. 1 · Carta
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `nav-link px-3 rounded ${isActive ? 'active bg-dark fw-semibold' : ''}`
              }
              to="/ejercicio2"
            >
              Ej. 2 · Solicitudes
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `nav-link px-3 rounded ${isActive ? 'active bg-dark fw-semibold' : ''}`
              }
              to="/ejercicio3"
            >
              Ej. 3 · Comprobantes
            </NavLink>
          </div>
        </div>
      </nav>

      <main className="py-4 bg-light min-vh-100">
        <Routes>
          <Route path="/" element={<Ejercicio1 />} />
          <Route path="/ejercicio2" element={<Ejercicio2 />} />
          <Route path="/ejercicio3" element={<Ejercicio3 />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;