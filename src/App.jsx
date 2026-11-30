// Componentes principales de la aplicación
import ProductList from './components/ProductList';
import ContactForm from "./components/ContactForm";
import Login from './components/Login';
import Storage from './components/Storage';
import { useState } from 'react';
import { getAuth, signOut } from 'firebase/auth';
import app from './firebase/config';

const auth = getAuth(app);

function App() {

  const [usuarioNavbar, setUsuarioNavbar] =
    useState(null); 

  const cerrarSesion = async () => {
    try {
      await signOut(auth);
      alert('Sesión cerrada correctamente');
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <>

      {/* Barra de navegación principal */}
     <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">

  <div className="container">

    <span className="navbar-brand fs-4">
      🛒 Israel Store
    </span>

    <div className="text-white d-flex align-items-center gap-3">

      {usuarioNavbar ? (

        <>
          <span>👤 {usuarioNavbar}</span>
          <button className="btn btn-outline-danger btn-sm" onClick={cerrarSesion}>
            Cerrar Sesión
          </button>
        </>

      ) : (

        <>
          Invitado
        </>

      )}

    </div>

  </div>

</nav>

          {/* Catálogo de productos (recibe el usuario autenticado) */}
      <ProductList usuario={usuarioNavbar} />


     

      {/* Autenticación Firebase */}
     <Login
  setUsuarioNavbar={setUsuarioNavbar}
/>

      {/* Almacenamiento de archivos en Firebase */}
      <Storage />

      {/* Pie de página */}
      <footer className="bg-dark text-white text-center p-4 mt-5">

              {/* Formulario conectado a Firestore */}
      <ContactForm />

      

      </footer>

    </>
  );
}

export default App;
