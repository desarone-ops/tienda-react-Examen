// Componente Hijo
// Recibe la información del producto mediante props
// y renderiza cada elemento del catálogo

function ProductItem({ producto, agregarProducto }) {

  return (

    <div className="col-md-4 mb-4">

      <div className="card h-100 shadow-sm">

        {/* Imagen del producto */}
        <img
          src={producto.imagen}
          className="card-img-top"
          alt={producto.nombre}
          style={{
            height: '220px',
            objectFit: 'cover'
          }}
        />

        <div className="card-body">

          {/* Nombre del producto */}
          <h5 className="card-title">
            {producto.nombre}
          </h5>

          {/* Precio del producto */}
          <p className="card-text">

            Precio:

            <strong>
              {' '}
              ${producto.precio.toLocaleString()}
            </strong>

          </p>

          {/* Comunicación Hijo → Padre mediante callback */}
          {/* Al hacer clic se envía el producto seleccionado */}
          <button
            className="btn btn-primary w-100"
            onClick={() => agregarProducto(producto)}
          >
            Agregar al carrito
          </button>

        </div>

      </div>

    </div>

  );

}

export default ProductItem;