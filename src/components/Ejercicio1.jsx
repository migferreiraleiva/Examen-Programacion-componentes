import React, { Component } from 'react';
import ProductoItem from './ProductoItem';

class Ejercicio1 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      comidas: [
        { id: 1, nombre: 'Empanada de Pino al Horno', precio: 2800 },
        { id: 2, nombre: 'Completo Italiano XL', precio: 3500 },
        { id: 3, nombre: 'Chorrillana Clásica', precio: 11900 }
      ],
      carrito: []
    };
  }

  agregarAlCarrito = (comida) => {
    this.setState((prevState) => ({
      carrito: [
        ...prevState.carrito,
        { ...comida, itemId: Date.now() + Math.random() }
      ]
    }));
  };

  quitarDelCarrito = (itemId) => {
    this.setState((prevState) => ({
      carrito: prevState.carrito.filter((item) => item.itemId !== itemId)
    }));
  };

  vaciarCarrito = () => {
    this.setState({ carrito: [] });
  };

  render() {
    const { comidas, carrito } = this.state;
    const total = carrito.reduce((acc, item) => acc + item.precio, 0);

    return (
      <div className="container my-4">
        <div className="card border-0 shadow mb-4">
          <div className="card-header bg-danger text-white d-flex justify-content-between align-items-center py-3">
            <h4 className="mb-0 fw-semibold">Ejercicio 1 · Carta de Comidas y Pedido</h4>
            <span className="badge bg-warning text-dark">{comidas.length} opciones</span>
          </div>
          <div className="card-body bg-light">
            <h5 className="mb-3 fw-bold">Platos Disponibles</h5>
            <div className="row">
              {comidas.map((item) => (
                <ProductoItem
                  key={item.id}
                  producto={item}
                  onAgregar={this.agregarAlCarrito}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="card border-0 shadow">
          <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center py-3">
            <h5 className="mb-0 fw-semibold">Carrito de Comidas ({carrito.length})</h5>
            {carrito.length > 0 && (
              <button
                type="button"
                className="btn btn-warning btn-sm fw-semibold text-dark"
                onClick={this.vaciarCarrito}
              >
                Vaciar Carrito
              </button>
            )}
          </div>
          <div className="card-body bg-light">
            {carrito.length === 0 ? (
              <p className="text-muted text-center my-3">
                El carrito está vacío. Presiona "+ Agregar al Pedido" en alguna comida.
              </p>
            ) : (
              <div className="table-responsive bg-white rounded shadow-sm">
                <table className="table table-striped table-hover align-middle mb-0">
                  <thead className="table-dark">
                    <tr>
                      <th>Comida</th>
                      <th>Precio</th>
                      <th className="text-end">Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {carrito.map((item) => (
                      <tr key={item.itemId}>
                        <td className="fw-medium">{item.nombre}</td>
                        <td>${item.precio.toLocaleString('es-CL')}</td>
                        <td className="text-end">
                          <button
                            type="button"
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => this.quitarDelCarrito(item.itemId)}
                          >
                            Quitar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="table-warning">
                    <tr className="fw-bold">
                      <td>Total a Pagar</td>
                      <td colSpan="2" className="fs-6">
                        ${total.toLocaleString('es-CL')}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default Ejercicio1;