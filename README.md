# Mavi

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.1.5.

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

## Demo pública

`npm run build:demo` compila en `dist/demo` la app con una academia inventada (`src/demo`), de solo lectura, sin sesión y sin servidor. Se copia a la carpeta `demo/` de la landing.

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

## Cloudflare

Cada cambio que llega a `develop` se publica solo en Cloudflare (`.github/workflows/deploy.yml`; usa los secretos `CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID` del repositorio). La API es el Worker `mavi-api`, del repo `mavi-backend`, y se publica primero; la web la llama en `/backend`, en su mismo dominio.

Desde una computadora:

```bash
npx wrangler login
npm run cf:deploy
```

Para probar las dos juntas en local, con los repos en carpetas vecinas:

```bash
npm run cf:build
(cd ../mavi-backend && npm run cf:build)
(cd ../mavi-backend && npx wrangler d1 migrations apply mavi-directorio --local --persist-to ../mavi/.wrangler/state)
npx wrangler dev -c wrangler.jsonc -c ../mavi-backend/wrangler.jsonc
```

`npm run build` sigue igual y apunta a Render.

### Varias academias

Se entra con la clave de la academia, el correo y la contraseña; la demo es la academia `mavi`. Una academia nueva se registra en `/registro`, y a su personal se le puede compartir `/login?academia=su-clave`. Solo aplica en Cloudflare (`academies` en `src/environments`): en Node la API atiende a una sola y no se pide la clave.
