# Pasaporte Gallo Pinto

Es sobre el personaje Trueno que se propuso comer en distintas sodas de las 7 provincias de Costa Rica. Sin embargo, quiere registrar lo realizado en cada local, ya que calcula terminar hasta el 2031, por lo que la clasificación sería por el nombre del sitio, nombre del plato que pidió, la calificación, el nombre de la persona que lo acompañó y la cantidad de provincias que le faltan 
visitar para completar su pasaporte.

## Enlaces

- **Sitio publicado (GitHub Pages):** https://msolisal01.github.io/pasaporte-gallo-pinto/
- **Repositorio:** https://github.com/msolisal01/pasaporte-gallo-pinto

## Funcionamiento de la App

1. Llenar el formulario en el apartado **Registrar visita**. En caso de querer volver, se debe marcar la opción "¿Volvería?".
2. Impresión del mensaje de error junto al campo cuya opción resulta inválida.
3. Aparición del apartado **Mi pasaporte** al registrar visitas y actualización del resumen.
4. Posibilidad de marcar o eliminar espacio marcado en cada tarjeta.
5. Visualización de visitas realizadas en una provincia por medio del filtro.
6. Impresión del mensaje "Pasaporte Completo" al tener como mínimo una visita en las 7 provincias.
7. Las visitas permanecen almacenadas en el navegador sin importar si se recarga la página.

## Estructura de archivos

```
pasaporte-gallo-pinto/
├── index.html
├── README.md
├── css/
│   └── estilos.css
└── js/
    ├── storage.js
    ├── api.js
    ├── ui.js
    └── app.js
```

## Archivo + Responsabilidad 

1. index.html: Estructura (`header`, `main` con dos `section`, `footer`), formulario `label` y cuatro scripts con `defer`. 

2. css/estilos.css: paleta `:root`, reset `box-sizing: border-box`, layout con Flexbox y Grid, y responsive con tres breakpoints. 

3. js/storage.js: único archivo con `localStorage`: clave en constante, lectura con `try...catch` y valor por defecto (`[]`). 

4. js/api.js: único archivo con `fetch`: pide lista de usuarios a API y devuelve sus nombres. 

5. js/ui.js: funciones crean y actualizan elementos del DOM (tarjetas, resumen, errores, select compas). 

6. js/app.js: estado (array visitas y filtro), reglas de validación, eventos (`addEventListener`) con delegación en tarjetas y arranque. 


## API usada

[JSONPlaceholder](https://jsonplaceholder.typicode.com/): `GET https://jsonplaceholder.typicode.com/users`.

Usar campo `name` de usuarios para llenar select "Compa de viaje" con opción fija "Fui solo", mientras muestra "Cargando compas..." y "Está deshabilitado". Si la petición falla, el formulario sigue funcionando con "Fui solo".

## Uso de IA

> Por medio de la inteligencia artificial obtuve una buena guía para crear y organizar el código de todos los archivos (html, css, js y README.md), además de la confirmación del funcionamiento esperado tanto en general como de cada archivo, según lo solicitado en el enunciado.