# Repositorio Superflex Evolución

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 10.0.6.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory. Use the `--prod` flag for a production build.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via [Protractor](http://www.protractortest.org/).

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI README](https://github.com/angular/angular-cli/blob/master/README.md).


## Proyecto base para la creacion de un nuevo microfrontend en superflex 
Update Abril 2024

* [Video Explicación por Alfredo Soto ](https://codesa1.sharepoint.com/sites/EVD/Re/Proyectos/Proyecto%20Evoluci%C3%B3n%20Digital/2.%20Ejecuci%C3%B3n/3.%20Arquitectura/Capacitaciones/Microfrontends/Creaci%C3%B3n%20de%20Microfrontends-20220509.mp4?isSPOFile=1&OR=Teams-HL&CT=1712090748472&clickparams=eyJBcHBOYW1lIjoiVGVhbXMtRGVza3RvcCIsIkFwcFZlcnNpb24iOiIxNDE1LzI0MDIyOTIwNjAyIiwiSGFzRmVkZXJhdGVkVXNlciI6ZmFsc2V9)

* [Puertos Asignados](https://codesa1.sharepoint.com/:x:/r/sites/EVD/Re/Proyectos/Proyecto%20Evoluci%C3%B3n%20Digital/2.%20Ejecuci%C3%B3n/3.%20Arquitectura/TOBE/Arquitectura%20Evoluci%C3%B3n%20CODESA/Desarrollo/Puertos%20Microservicios.xlsx?d=wbf1fde9c77c6481087b6e2975b86cbab&csf=1&web=1&e=DNmzty)

### Comando Bash

````bash
sh create-sf-pos-web-base.sh nombre_microfront puerto ruta_a_clonar

#Ejemplo
sh create-sf-pos-web-base.sh sf_pos_web_home 4211 ../

````

Adicionalmente se debe copiar de un proyecto ya desplegado los archivos faltantes,estos se ubican en la raiz del proyecto, y es necesario copiarlos de otro porque algunos no se generan con el comando anterior, uno de ellos es .browserlist.
