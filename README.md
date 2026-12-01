# 🛒 Israel Store — Proyecto Evaluacion examen  React, Firebase y Cordova

Aplicación web y móvil de comercio electrónico desarrollada con **React 19 + Vite**, estilizada con **Bootstrap 5**, conectada a servicios en la nube de **Firebase** y empaquetada como aplicación nativa **Android (APK)** mediante **Apache Cordova**.

---

## 🌐 Enlaces de Entrega
* **Página Web Desplegada (Netlify):** https://tienda-react-store.netlify.app/
* **Repositorio GitHub:** https://github.com/desarone-ops/tienda-react-Examen

---

## 📋 Estructura de Ejercicios Implementados

### Ejercicio 1: Catálogo y Carrito de Compras
* **Componentes:** Arquitectura Padre-Hijo (`ProductList` y componente hijo de producto).
* **Renderizado Dinámico:** Listado de productos implementado mediante `.map()`.
* **Comunicación:** Paso de datos mediante `props` y ejecución de eventos hijo-padre con `callbacks`.
* **Gestión de Estado:** Actualización del carrito de compras utilizando `state` y `this.setState({})`.

### Ejercicio 2: Formulario de Contacto y Base de Datos
* **Validaciones:** Control de campos requeridos, longitud mínima y formato de correo electrónico usando `simple-react-validator`.
* **Persistencia en la Nube:** Conexión directa con **Firebase Firestore** (`addDoc`) para almacenar los registros en la colección `usuarios`.

### Ejercicio 3: Diseño, Autenticación, Storage y Despliegue Android
* **Interfaz Responsiva:** Estilización integral con **Bootstrap 5** bajo paleta blanco y azul.
* **Firebase Authentication:** Registro de usuarios, inicio de sesión, cierre de sesión y detección de estado activo en tiempo real (`onAuthStateChanged`).
* **Firebase Storage:** Carga de archivos locales hacia la nube (`uploadBytes`) y generación de vista previa mediante URL pública (`getDownloadURL`).
* **Despliegue Web y Móvil:** Publicación continua en **Netlify** y compilación/firma digital de **APK** con **Cordova**, **Gradle** y **Android Studio**.

---

## 📁 Estructura del Proyecto

```text
├── public/                 # Archivos estáticos base
├── src/
│   ├── components/         # Componentes modulares de la aplicación
│   │   ├── ProductList.jsx # Catálogo y lógica del carrito (Ejercicio 1)
│   │   ├── ContactForm.jsx # Formulario validado + Firestore (Ejercicio 2)
│   │   ├── Login.jsx       # Autenticación con Firebase Auth (Ejercicio 3)
│   │   └── Storage.jsx     # Subida de archivos a Firebase Storage (Ejercicio 3)
│   ├── firebase/
│   │   └── config.js       # Credenciales e inicialización de Firebase
│   ├── App.jsx             # Componente contenedor principal y navegación
│   └── main.jsx            # Punto de entrada de React + Vite
├── index.html              # Plantilla HTML principal de Vite
├── vite.config.js          # Configuración de empaquetado Vite
├── package.json            # Dependencias y scripts del proyecto
└── README.md               # Documentación técnica
```

---

## 🚀 Instalación y Ejecución Local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com.git
   cd tienda-react-examen
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar servidor de desarrollo (Vite):**
   ```bash
   npm run dev
   ```

---

## 📱 Compilación y Firma de APK (Android)

1. Configurar `base: './'` en `vite.config.js` y generar compilación de producción: `npm run build`
2. Transferir el contenido de la carpeta `dist/` al directorio `www/` del proyecto Cordova.
3. Compilar release: `cordova build android --release`
4. Alinear con `zipalign` y firmar digitalmente con `apksigner` utilizando keystore privado.


# 1. Crea la llave en la raíz de IsraelStoreApp (para que Gradle nunca la borre)
keytool -genkey -v -keystore /Users/isriverosl/Desktop/IsraelRiveros/Proyectos/IsraelStoreApp/israelstore.keystore -alias israelkey -keyalg RSA -keysize 2048 -validity 10000

# 2. Firma el APK apuntando a esa ubicación segura
/Users/isriverosl/Library/Android/sdk/build-tools/*/apksigner sign --ks /Users/isriverosl/Desktop/IsraelRiveros/Proyectos/IsraelStoreApp/israelstore.keystore --out IsraelStore-Firmado.apk app-aligned.apk

---

## 👨‍💻 Autores
* **Israel_Riveros_Luna**  — Examen Programacion de componentes
