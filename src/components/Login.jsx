// Hooks de React
import { useState, useEffect } from 'react';

// Configuración Firebase
import app from '../firebase/config';

// Firebase Authentication
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';

// Inicialización de Firebase Auth
const auth = getAuth(app);

// Componente de autenticación
function Login({ setUsuarioNavbar }) {

  // Estados del formulario
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Estado del usuario autenticado
  const [usuario, setUsuario] = useState(null);

  // Detecta cambios de sesión
 useEffect(() => {

  const unsubscribe = onAuthStateChanged(
    auth,
    (user) => {

      if (user) {

        setUsuario(user.email);

        setUsuarioNavbar(user.email);

      } else {

        setUsuario(null);

        setUsuarioNavbar(null);

      }

    }
  );

  return () => unsubscribe();

}, [setUsuarioNavbar]);

  // Registro de usuarios
  const registrar = async () => {

    try {

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert('Usuario registrado correctamente');

      setEmail('');
      setPassword('');

    } catch (error) {

      console.error(error);

      alert(error.message);

    }

  };

  // Inicio de sesión
  const ingresar = async () => {

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert('Inicio de sesión exitoso');

      setEmail('');
      setPassword('');

    } catch (error) {

      console.error(error);

      alert(error.message);

    }

  };

  // Cierre de sesión
  const cerrarSesion = async () => {

    try {

      await signOut(auth);

      alert('Sesión cerrada correctamente');

    } catch (error) {

      console.error(error);

      alert(error.message);

    }

  };

  // Si el usuario ya ingresó, desaparece todo este componente
  if (usuario) {
    return null;
  }

  return (

    <div className="container mt-5">

      <div className="card shadow border-0">

        <div className="card-header bg-primary text-white text-center">

          <h4 className="mb-0">
            👤 Portal de Clientes
          </h4>

        </div>

        <div className="card-body p-4">

          <div className="alert alert-info">

            Ingrese sus credenciales para acceder.

          </div>

          <div className="mb-3">

            <label className="form-label">
              Correo Electrónico
            </label>

            <input
              type="email"
              className="form-control"
              placeholder="correo@ejemplo.com"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

          </div>

          <div className="mb-4">

            <label className="form-label">
              Contraseña
            </label>

            <input
              type="password"
              className="form-control"
              placeholder="Ingrese contraseña"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

          </div>

          <div className="d-flex gap-2">

            <button
              className="btn btn-success flex-fill"
              onClick={registrar}
            >
              Registrarse
            </button>

            <button
              className="btn btn-primary flex-fill"
              onClick={ingresar}
            >
              Iniciar Sesión
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Login;
