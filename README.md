# AdoptaYa - Práctica 6 Microservicios

## Equipo 7

- johndave06
- 1AngelST1

## Proyecto

Plataforma web de adopción de mascotas con arquitectura de microservicios.

## Carpetas

- `frontend/` - Aplicación Angular (puerto 4200)
- `backend/` - Microservicios Node.js/Express

## Microservicios

1. ms-mascotas (puerto 3001)
2. ms-postulaciones (puerto 3002)
3. ms-contacto (puerto 3003)

## Instalación y ejecución

Ver las instrucciones en cada carpeta respectiva.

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
