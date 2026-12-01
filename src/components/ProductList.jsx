import { Component } from 'react';
import ProductItem from './ProductItem';

// Componente Padre
// Administra el catálogo con stock reactivo, el carrito de compras y la confirmación de pedidos
class ProductList extends Component {

  constructor(props) {

    super(props);

    // Base URL para evitar recortes en los enlaces de imágenes
    const baseImg = 'https://images.unsplash.com/';

    // State utilizado para almacenar los productos (con su stock) y el carrito
    this.state = {
      productos: [
        {
          id: 1,
          nombre: 'Laptop Lenovo IdeaPad',
          precio: 750000,
          stock: 4,
          imagen: `${baseImg}photo-1496181133206-80ce9b88a853?w=500`
        },
        {
          id: 2,
          nombre: 'Samsung Galaxy S24',
          precio: 950000,
          stock: 3,
          imagen: `${baseImg}photo-1511707171634-5f897ff02aa9?w=500`
        },
        {
          id: 3,
          nombre: 'Audífonos Sony WH-1000XM5',
          precio: 250000,
          stock: 6,
          imagen: `${baseImg}photo-1505740420928-5e560c06d30e?w=500`
        },
        {
          id: 4,
          nombre: 'Teclado Mecánico Logitech',
          precio: 120000,
          stock: 5,
          imagen: `${baseImg}photo-1511467687858-23d96c32e4ae?w=500`
        },
        {
          id: 5,
          nombre: 'Monitor Dell 24"',
          precio: 280000,
          stock: 2,
          imagen: `${baseImg}photo-1527443224154-c4a3942d3acf?w=500`
        },
        {
          id: 6,
          nombre: 'Mouse Gamer Logitech',
          precio: 45000,
          stock: 8,
          imagen: `${baseImg}photo-1527864550417-7fd91fc51a46?w=500`
        }
      ],
      carrito: []
    };

  }

  // Callback Hijo -> Padre: Agrega producto al carrito y resta 1 al stock disponible
  agregarProducto = (productoSeleccionado) => {

    // Verifica que aún quede stock antes de agregar
    if (productoSeleccionado.stock <= 0) {
      alert('No queda stock disponible para este producto');
      return;
    }

    // Descuenta 1 unidad al producto correspondiente dentro del state
    const productosActualizados = this.state.productos.map((prod) =>
      prod.id === productoSeleccionado.id
        ? { ...prod, stock: prod.stock - 1 }
        : prod
    );

    // Actualiza tanto el catálogo como el carrito mediante this.setState()
    this.setState({
      productos: productosActualizados,
      carrito: [...this.state.carrito, productoSeleccionado]
    });

  };

  // Elimina un producto del carrito por su índice y devuelve +1 unidad al stock
  eliminarDelCarrito = (indexEliminar, productoId) => {

    // Devuelve 1 unidad al stock del producto eliminado
    const productosActualizados = this.state.productos.map((prod) =>
      prod.id === productoId
        ? { ...prod, stock: prod.stock + 1 }
        : prod
    );

    // Filtra el elemento específico del carrito
    const carritoActualizado = this.state.carrito.filter(
      (_, index) => index !== indexEliminar
    );

    this.setState({
      productos: productosActualizados,
      carrito: carritoActualizado
    });

  };

  // Confirma la compra solo si el usuario está autenticado
  realizarPedido = () => {

    if (this.state.carrito.length === 0) return;

    // Validación de sesión activa recibida por props desde App.js
    if (!this.props.usuario) {
      alert('⚠️ Debes registrarte o iniciar sesión en el Portal de Clientes para realizar tu pedido.');
      return;
    }

    const totalCompra = this.calcularTotal();

    alert(
      `✅ ¡Pedido realizado con éxito!\nCliente: ${this.props.usuario}\nTotal pagado: $${totalCompra.toLocaleString()}\nGracias por comprar en Israel Store.`
    );

    // Vacía el carrito conservando el nuevo stock descontado
    this.setState({
      carrito: []
    });

  };

  // Calcula la suma total de los precios en el carrito
  calcularTotal = () => {
    return this.state.carrito.reduce((acumulador, item) => acumulador + item.precio, 0);
  };

  render() {

    const { productos, carrito } = this.state;
    const { usuario } = this.props;

    return (

      <div className="container mt-4">

        {/* Encabezado principal */}
        <div className="text-center mb-4">

          <h1 className="text-primary fw-bold">🛒 Israel Store</h1>

          <p className="text-muted">
            Tu tienda tecnológica online
          </p>

        </div>

        {/* Panel de Resumen del Carrito y Realizar Pedido */}
        <div className="card shadow-sm border-primary-subtle mb-4">

          <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
            <span className="fw-semibold">
              🛍️ Resumen del Carrito ({carrito.length} {carrito.length === 1 ? 'producto' : 'productos'})
            </span>
            <span className="badge bg-white text-primary fs-6">
              Total: ${this.calcularTotal().toLocaleString()}
            </span>
          </div>

          <div className="card-body bg-white">

            {carrito.length === 0 ? (

              <p className="text-muted text-center mb-0">
                Tu carrito está vacío. Selecciona productos del catálogo para comenzar.
              </p>

            ) : (

              <>
                {/* Lista de productos agregados con opción de quitar */}
                <ul className="list-group list-group-flush mb-3">
                  {carrito.map((item, index) => (
                    <li
                      key={index}
                      className="list-group-item d-flex justify-content-between align-items-center px-0"
                    >
                      <div>
                        <span className="fw-semibold">{item.nombre}</span>
                        <span className="text-primary ms-2">
                          ${item.precio.toLocaleString()}
                        </span>
                      </div>

                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => this.eliminarDelCarrito(index, item.id)}
                      >
                        Quitar
                      </button>
                    </li>
                  ))}
                </ul>

                {/* Botón para confirmar y realizar el pedido (cambia según si está logueado) */}
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                  {!usuario ? (
                    <small className="text-danger fw-semibold">
                      🔒 Inicia sesión o regístrate abajo para finalizar la compra.
                    </small>
                  ) : (
                    <small className="text-success fw-semibold">
                      ✅ Comprando como: {usuario}
                    </small>
                  )}

                  <button
                    className={`btn fw-semibold px-4 ${usuario ? 'btn-primary' : 'btn-outline-secondary'}`}
                    onClick={this.realizarPedido}
                  >
                    {usuario
                      ? `✅ Realizar Pedido ($${this.calcularTotal().toLocaleString()})`
                      : '🔒 Inicia sesión para comprar'}
                  </button>
                </div>
              </>

            )}

          </div>

        </div>

        {/* Comunicación Padre → Hijo mediante props */}
        {/* Uso de map() para renderizar la lista de productos */}
        <div className="row">

          {productos.map((producto) => (

            <ProductItem

              key={producto.id}

              producto={producto}

              agregarProducto={this.agregarProducto}

            />

          ))}

        </div>

      </div>

    );

  }

}

export default ProductList;
