# muga-orm-lens

**muga.dev / sistemas mínimos 01 — ORM Lens**

ORM Lens es una herramienta mínima para visualizar cómo un dato externo atraviesa dominio, persistencia y salida pública.

## Concepto

Un ORM organiza la traducción entre datos externos, entidades de dominio y estructuras de persistencia.

Este proyecto reduce ese concepto a una pieza visual simple.

El flujo principal es:

1. entrada cruda;
2. entidad normalizada;
3. representación persistente;
4. salida controlada.

## Objetivo

Construir una mini app que muestre, de forma clara, cómo cambia un dato cuando pasa por distintas capas de una aplicación.

La prioridad no es implementar un ORM completo.

La prioridad es hacer visible la separación entre:

- dato externo;
- entidad de dominio;
- modelo de persistencia;
- salida pública.

## Alcance inicial

La versión `v0.1.0` debe permitir:

- mostrar un dato crudo de ejemplo;
- transformarlo en una entidad normalizada;
- adaptarlo a una representación persistente;
- devolver una salida controlada;
- visualizar cada paso como una capa separada.

## Fuera de alcance

Esta versión no incluye:

- backend;
- base de datos real;
- autenticación;
- ORM real;
- múltiples entidades;
- dashboard genérico;
- edición avanzada de registros.

## Stack

- HTML
- CSS
- JavaScript vanilla
- GitHub Pages

## Estado

En desarrollo.