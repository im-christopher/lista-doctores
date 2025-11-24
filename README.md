# GestionDoctoresAngular

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.0.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Gestión de Doctores (CRUD)

La aplicación incluye una vista de gestión de doctores accesible en la ruta `/doctores`.

- Lista: muestra tarjetas con nombre, especialidad, foto y datos de contacto.
- Agregar: botón "Agregar Doctor" abre el formulario (`/doctores/nuevo`).
- Editar: enlace "Editar" en cada tarjeta (`/doctores/:id/editar`).
- Eliminar: botón "Eliminar" con confirmación.

### Persistencia
Los datos se guardan en `localStorage` bajo la clave `doctores`. Al iniciar por primera vez se cargan dos doctores de ejemplo. Puedes limpiar el almacenamiento desde las herramientas del navegador para reiniciar.

### Fotos
Al crear o editar un doctor puedes subir una imagen (se guarda como Data URL). Si no se proporciona, se muestra un placeholder.

### Modelo
```
interface Doctor {
	id: string;
	nombre: string;
	especialidad: string;
	fotoUrl: string;
	telefono?: string;
	email?: string;
}
```

### Servicio
`DoctorService` expone métodos `listar`, `obtener`, `agregar`, `actualizar`, `eliminar` usando signals para reactividad.

### Próximas mejoras sugeridas
1. Validaciones más avanzadas (teléfono, tamaño de imagen).
2. Uso de Angular Material para estilos más completos.
3. Integración con backend real (API REST) reemplazando `localStorage`.


Sigue estos pasos para ejecutar el proyecto

### 1. Prerrequisitos
- Node.js LTS (>= 18). Verificar con `node -v`.
- Angular CLI (versión 20): instalar si no la tiene
	```bash
	npm install -g @angular/cli@20
	```

### 2. Obtener el código
descomprimir y abrir la carpeta en VS Code.

### 3. Instalar dependencias
```bash
npm install
```
Esto instalará Angular 20, Material y demás paquetes indicados en `package.json`.

### 4. Ejecutar en desarrollo
```bash
npm start
```
Abrir `http://localhost:4200/`. Guardar cambios recarga la app automáticamente.

### 5. Uso básico
- Redirección inicial a `/doctores`.
- Botón "Nuevo" crea registros.
- Editar y eliminar con los íconos del extremo derecho.
- Persistencia local en `localStorage` (clave `doctores`). Para reiniciar datos, borrar esa clave desde DevTools del navegador.

### 6. Build producción
```bash
npm run build
```
Genera `dist/gestion-doctores-angular/` lista para un servidor estático (Nginx, Apache, GitHub Pages, etc.).

### 7. Tests
```bash
npm test
```
Ejecuta los tests (mínimos por ahora) con Karma/Jasmine.

### 8. Problemas comunes
| Problema | Solución |
|----------|----------|
| CLI incompatible | Asegurarse de usar `@angular/cli@20` (`ng version`). |
| Puerto 4200 ocupado | `ng serve --port 4300`. |
| Datos antiguos | Borrar `localStorage` o usar ventana privada. |

### 9. Recomendaciones al compartir
- Incluir este README completo.
- Indicar versión de Node con la que se desarrolló.
- Crear script adicional si se agrega backend futuro (por ejemplo `npm run api`).

