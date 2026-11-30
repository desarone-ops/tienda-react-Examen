// Componente Hijo
// Recibe la información del producto (incluyendo su stock actual) mediante props
// y renderiza cada tarjeta del catálogo

function ProductItem({ producto, agregarProducto }) {

  // Verifica si el producto se quedó sin unidades disponibles
  const sinStock = producto.stock <= 0;

  return (

    <div className="col-md-4 mb-4">

      <div className="card h-100 shadow-sm border-0">

        {/* Imagen del producto */}
        <img
          src={producto.imagen}
          className="card-img-top"
          alt={producto.nombre}
          style={{
            height: '220px',
            objectFit: 'cover',
            opacity: sinStock ? 0.6 : 1
          }}
        />

        <div className="card-body bg-white d-flex flex-column justify-content-between">

          <div>
            {/* Nombre del producto */}
            <h5 className="card-title fw-bold">
              {producto.nombre}
            </h5>

            {/* Precio y Stock disponible */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <p className="card-text mb-0">
                Precio: <strong className="text-primary">${producto.precio.toLocaleString()}</strong>
              </p>

              <span className={`badge ${sinStock ? 'bg-secondary' : 'bg-primary-subtle text-primary'}`}>
                {sinStock ? 'Agotado' : `Stock: ${producto.stock}`}
              </span>
            </div>
          </div>

          {/* Comunicación Hijo → Padre mediante callback */}
          {/* Se deshabilita automáticamente si el stock llega a 0 */}
          <button
            className={`btn w-100 fw-semibold ${sinStock ? 'btn-secondary' : 'btn-primary'}`}
            disabled={sinStock}
            onClick={() => agregarProducto(producto)}
          >
            {sinStock ? 'Sin Stock' : '🛒 Agregar al carrito'}
          </button>

        </div>

      </div>

    </div>

  );

}

export default ProductItem;
