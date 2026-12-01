import React, { Component } from 'react';

class ProductoItem extends Component {
  render() {
    const { producto, onAgregar } = this.props;

    return (
      <div className="col-md-4 mb-3">
        <div className="card h-100 border-0 shadow-sm border-top border-4 border-warning">
          <div className="card-body d-flex flex-column justify-content-between">
            <div>
              <span className="badge bg-dark mb-2">Comida</span>
              <h6 className="card-title fw-bold mb-1">{producto.nombre}</h6>
              <p className="card-text text-danger fw-semibold fs-6 mb-3">
                ${producto.precio.toLocaleString('es-CL')}
              </p>
            </div>

            <button
              type="button"
              className="btn btn-warning btn-sm fw-semibold text-dark w-100"
              onClick={() => onAgregar(producto)}
            >
              + Agregar al Pedido
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default ProductoItem;