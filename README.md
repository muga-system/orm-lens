# muga-orm-lens

**muga.dev / sistemas mínimos 01 — ORM Lens**

ORM Lens es una herramienta mínima para visualizar cómo un dato externo atraviesa dominio, persistencia y salida pública.

https://muga-system.github.io/orm-lens/

## Concepto

Un ORM organiza la traducción entre datos externos, entidades de dominio y estructuras de persistencia.

Este proyecto reduce ese concepto a una pieza visual simple, donde cada capa del flujo queda separada y visible.

## Flujo principal

La herramienta muestra cuatro etapas:

1. **Entrada cruda**
   Dato externo antes de aplicar reglas internas del sistema.

2. **Entidad normalizada**
   Forma interna del dato después de limpiar valores y tipos.

3. **Representación persistente**
   Adaptación del dato a una estructura similar a almacenamiento.

4. **Salida controlada**
   Datos que el sistema decide exponer hacia afuera.

## Objetivo

Construir una mini app que muestre, de forma clara, cómo cambia un dato cuando pasa por distintas capas de una aplicación.

La prioridad no es implementar un ORM completo.

La prioridad es hacer visible la separación entre:

* dato externo;
* entidad de dominio;
* modelo de persistencia;
* salida pública.

## Alcance de v0.1.0

La versión inicial permite:

* mostrar un dato crudo de ejemplo;
* normalizarlo como entidad de dominio;
* adaptarlo a una representación persistente simulada;
* generar una salida controlada;
* visualizar cada capa en un panel separado;
* leer el flujo completo sin backend ni base de datos real.

## Fuera de alcance

Esta versión no incluye:

* backend;
* base de datos real;
* autenticación;
* ORM real;
* múltiples entidades;
* formularios editables;
* persistencia en navegador;
* dashboard genérico.

## Stack

* HTML
* CSS
* JavaScript vanilla

## Decisiones técnicas

* El proyecto usa JavaScript vanilla para mantener el flujo legible.
* La persistencia se simula porque el foco está en la traducción entre capas.
* Los datos se renderizan como JSON para mostrar la transformación con claridad.
* La interfaz usa paneles separados para reforzar la responsabilidad de cada etapa.
* El diseño mantiene superficies rectas y `border-radius: 0`.

## Estructura del proyecto

```text
muga-orm-lens/
├── CHANGELOG.md
├── README.md
├── docs/
│   └── concept.md
├── index.html
└── src/
    ├── scripts/
    │   └── main.js
    └── styles/
        └── main.css
```

## Estado

Versión inicial funcional.

Pendiente antes de publicación final:

* configurar repositorio remoto;
* publicar demo;
* agregar enlace de demo;
* cerrar `v0.1.0`;
* preparar publicación de LinkedIn.
