// Hooks de React para manejar estados y referencias persistentes
import { useState, useRef } from 'react';

// Librería para validar los campos del formulario
import SimpleReactValidator from 'simple-react-validator';

// Configuración de inicialización de Firebase
import app from '../firebase/config';

// Funciones de Firebase Firestore para conectar y guardar documentos
import {
  getFirestore,
  collection,
  addDoc
} from 'firebase/firestore';

// Inicialización de la instancia de base de datos Firestore
const db = getFirestore(app);

// Componente de formulario de contacto integrado como sección de pie de página
function ContactForm() {

  // Estados para almacenar los valores ingresados por el usuario
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');

  // Estado auxiliar para forzar el re-renderizado y mostrar mensajes de validación al instante
  const [, forceUpdate] = useState();

  // Referencia al validador para mantener su estado entre renderizados
  const validator = useRef(
    new SimpleReactValidator()
  );

  // Función que se ejecuta al enviar el formulario
  const enviarFormulario = async (e) => {

    // Evita que la página se recargue al enviar el formulario
    e.preventDefault();

    // Verifica si todos los campos cumplen con las reglas de validación
    if (!validator.current.allValid()) {

      // Activa la visualización de los mensajes de error
      validator.current.showMessages();

      // Actualiza la vista para que los errores sean visibles
      forceUpdate(1);

      return;
    }

    try {

      // Guarda un nuevo documento en la colección "usuarios" de Firestore
      await addDoc(
        collection(db, "usuarios"),
        {
          nombre,
          correo
        }
      );

      // Notifica al usuario que el registro fue exitoso
      alert("Datos guardados correctamente");

      // Limpia los campos del formulario
      setNombre('');
      setCorreo('');

      // Oculta los mensajes de validación tras un envío exitoso
      validator.current.hideMessages();

    } catch (error) {

      // Muestra el error en consola y alerta al usuario si falla la conexión
      console.error(error);

      alert("Error al guardar");

    }
  };

  return (

    // Sección oscura ubicada al final de la página con estilo de pie de página
    <section className="bg-dark text-white pt-5 pb-4 mt-5 border-top border-secondary">

      <div className="container">

        <div className="row align-items-center g-4">

          {/* Columna izquierda: Información de contacto de la tienda */}
          <div className="col-md-5">

            <h4 className="fw-bold mb-3">
              📩 Contáctanos
            </h4>

            <p className="text-secondary">
              ¿Tienes dudas sobre algún producto o pedido? Déjanos tus datos y nos pondremos en contacto contigo.
            </p>

            {/* Lista con datos informativos */}
            <ul className="list-unstyled text-secondary small mt-3">
              <li className="mb-1">📍 Santiago, Chile</li>
              <li className="mb-1">✉️ contacto@israelstore.cl</li>
              <li>🕒 Atención: Lun - Vie 9:00 a 18:00</li>
            </ul>

          </div>

          {/* Columna derecha: Tarjeta con el formulario de ingreso de datos */}
          <div className="col-md-7">

            <div className="card bg-secondary bg-opacity-10 border-secondary text-white p-4">

              <h5 className="mb-3">
                Formulario de Contacto
              </h5>

              {/* Inicio del formulario controlado */}
              <form onSubmit={enviarFormulario}>

                <div className="row g-3">

                  {/* Campo de entrada: Nombre */}
                  <div className="col-md-6">

                    <label className="form-label small">
                      Nombre
                    </label>

                    <input
                      type="text"
                      className="form-control bg-dark text-white border-secondary"
                      placeholder="Tu nombre"
                      value={nombre}
                      onChange={(e) =>
                        setNombre(e.target.value)
                      }
                    />

                    {/* Mensaje de error si el nombre está vacío o tiene menos de 3 caracteres */}
                    <div className="text-warning small mt-1">
                      {
                        validator.current.message(
                          'nombre',
                          nombre,
                          'required|min:3'
                        )
                      }
                    </div>

                  </div>

                  {/* Campo de entrada: Correo electrónico */}
                  <div className="col-md-6">

                    <label className="form-label small">
                      Correo
                    </label>

                    <input
                      type="email"
                      className="form-control bg-dark text-white border-secondary"
                      placeholder="correo@ejemplo.com"
                      value={correo}
                      onChange={(e) =>
                        setCorreo(e.target.value)
                      }
                    />

                    {/* Mensaje de error si el correo está vacío o no tiene formato válido */}
                    <div className="text-warning small mt-1">
                      {
                        validator.current.message(
                          'correo',
                          correo,
                          'required|email'
                        )
                      }
                    </div>

                  </div>

                </div>

                {/* Botón de envío alineado a la derecha */}
                <div className="mt-3 text-end">

                  <button
                    type="submit"
                    className="btn btn-primary px-4"
                  >
                    Guardar
                  </button>

                </div>

              </form>

            </div>

          </div>

        </div>

      </div>

    </section>

  );
}

// Exportación del componente para su uso en App.js
export default ContactForm;
