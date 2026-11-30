import { Component } from 'react';
import ProductItem from './ProductItem';

// Componente Padre
// Administra la lista de productos y el carrito de compras
class ProductList extends Component {

  constructor(props) {

    super(props);

    // State utilizado para almacenar los productos
    // agregados al carrito
    this.state = {
      carrito: []
    };

  }

  // Lista de productos que será recorrida mediante map()
  productos = [

    {
      id: 1,
      nombre: 'Laptop Lenovo IdeaPad',
      precio: 750000,
      imagen:
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'
    },

    {
      id: 2,
      nombre: 'Samsung Galaxy S24',
      precio: 950000,
      imagen:
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500'
    },

    {
      id: 3,
      nombre: 'Audífonos Sony WH-1000XM5',
      precio: 250000,
      imagen:
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
    },

    {
      id: 4,
      nombre: 'Teclado Mecánico Logitech',
      precio: 120000,
      imagen:
        'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500'
    },

    {
      id: 5,
      nombre: 'Monitor Dell 24"',
      precio: 280000,
      imagen:
        'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500'
    },

    {
      id: 6,
      nombre: 'Mouse Gamer Logitech',
      precio: 45000,
      imagen:
        'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500'
    }

  ];

  // Callback que recibe información desde el componente hijo
  agregarProducto = (producto) => {

    // Actualiza el carrito utilizando state y setState()
    this.setState({
      carrito: [...this.state.carrito, producto]
    });

  };

  render() {

    return (

      <div className="container mt-4">

        {/* Encabezado principal */}
        <div className="text-center mb-4">

          <h1>🛒 Israel Store</h1>

          <p className="text-muted">
            Tu tienda tecnológica online
          </p>

        </div>

        {/* Muestra la cantidad de productos agregados al carrito */}
        <div className="alert alert-primary text-center fs-5">

          🛒 Productos en carrito:

          <strong>
            {' '}
            {this.state.carrito.length}
          </strong>

        </div>

        {/* Comunicación Padre → Hijo mediante props */}
        {/* Uso de map() para renderizar la lista de productos */}

        <div className="row">

          {this.productos.map((producto) => (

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