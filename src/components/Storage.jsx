// Hook de React para manejar el estado del archivo seleccionado y su enlace
import { useState } from 'react';

// Configuración e inicialización de tu proyecto Firebase
import app from '../firebase/config';

// Funciones de Firebase Storage:
// - getStorage: conecta con el servicio de almacenamiento en la nube
// - ref: crea la ruta y nombre donde se guardará el archivo
// - uploadBytes: sube el archivo físico al servidor
// - getDownloadURL: obtiene el enlace público para ver o descargar el archivo
import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL
} from 'firebase/storage';

// Inicialización del servicio de almacenamiento de Firebase
const storage = getStorage(app);

// Componente para subir y visualizar archivos en la nube
function Storage() {

  // Estado para guardar temporalmente el archivo seleccionado desde el dispositivo
  const [archivo, setArchivo] = useState(null);

  // Estado para guardar la URL pública una vez que el archivo se sube con éxito
  const [url, setUrl] = useState('');

  // Función asíncrona que ejecuta la subida del archivo a Firebase
  const subirArchivo = async () => {

    // Validación: detiene el proceso si el usuario no ha elegido ningún archivo
    if (!archivo) {

      alert('Seleccione un archivo');

      return;

    }

    try {

      // Define la ubicación exacta en Firebase Storage (carpeta "imagenes" + nombre original)
      const storageRef = ref(
        storage,
        `imagenes/${archivo.name}`
      );

      // Sube el archivo seleccionado a la referencia creada
      await uploadBytes(
        storageRef,
        archivo
      );

      // Solicita el enlace público de descarga del archivo recién subido
      const downloadURL =
        await getDownloadURL(storageRef);

      // Guarda el enlace en el estado para mostrarlo en pantalla
      setUrl(downloadURL);

      // Confirma al usuario que la operación terminó bien
      alert('Archivo subido correctamente');

    } catch (error) {

      // Muestra el detalle técnico en consola y alerta al usuario si ocurre un fallo
      console.error(error);

      alert('Error al subir archivo');

    }

  };

  return (

    <div className="container mt-5">

      {/* Tarjeta principal con sombra y fondo blanco */}
      <div className="card shadow border-0 overflow-hidden">

        {/* Encabezado estilizado en Azul */}
        <div className="card-header bg-primary text-white d-flex align-items-center justify-content-between py-3">
          <h5 className="mb-0">
            ☁️ Firebase Storage — Subir Archivos
          </h5>
          <span className="badge bg-white text-primary">Nube Activa</span>
        </div>

        <div className="card-body bg-white p-4">

          <p className="text-muted small mb-3">
            Selecciona una imagen o archivo desde tu dispositivo para almacenarlo en Firebase.
          </p>

          {/* Grupo horizontal con selector de archivo y botón de subida en Azul */}
          <div className="input-group mb-3">

            <input
              type="file"
              className="form-control"
              onChange={(e) =>
                setArchivo(
                  e.target.files[0]
                )
              }
            />

            <button
              className="btn btn-primary px-4"
              onClick={subirArchivo}
            >
              ⬆️ Subir Archivo
            </button>

          </div>

          {/* Renderizado condicional: muestra vista previa y enlace si ya se subió el archivo */}
          {url && (

            <div className="mt-4 p-3 bg-light border border-primary-subtle rounded text-center">

              <h6 className="text-primary fw-bold mb-3">
                ✅ Archivo disponible en la nube
              </h6>

              {/* Vista previa de la imagen subida */}
              <div className="mb-3">
                <img
                  src={url}
                  alt="Vista previa subida"
                  className="img-fluid rounded shadow-sm border"
                  style={{ maxHeight: '220px', objectFit: 'cover' }}
                />
              </div>

              {/* Botón estilizado en Azul para abrir el archivo en otra pestaña */}
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-primary btn-sm"
              >
                🔗 Abrir archivo en nueva pestaña
              </a>

            </div>

          )}

        </div>

      </div>

    </div>

  );
}

// Exportación del componente para integrarlo en App.js
export default Storage;
