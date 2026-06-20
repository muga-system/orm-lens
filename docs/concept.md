# Concepto — ORM Lens

## Idea central

Un ORM es una capa de traducción entre datos externos, entidades de dominio y estructuras de persistencia.

ORM Lens reduce ese proceso a un flujo visual mínimo.

## Flujo del sistema

La herramienta trabaja sobre cuatro capas.

### 1. Entrada cruda

Es el dato como llega desde afuera del sistema.

Puede venir con espacios innecesarios, formatos inconsistentes o tipos todavía no normalizados.

Ejemplo:

    {
      "name": "  Ana Gomez  ",
      "email": "ANA@MAIL.COM",
      "age": "32"
    }

### 2. Entidad normalizada

Es el dato después de aplicar reglas internas del dominio.

En esta capa el sistema transforma el dato para poder trabajar con una estructura más segura y predecible.

Ejemplo:

    {
      "name": "Ana Gomez",
      "email": "ana@mail.com",
      "age": 32
    }

### 3. Representación persistente

Es la forma que el dato toma cuando se adapta a una estructura de almacenamiento.

No tiene por qué ser idéntica a la entidad de dominio.

Ejemplo:

    {
      "id": "user_001",
      "full_name": "Ana Gomez",
      "email_address": "ana@mail.com",
      "age": 32,
      "created_at": "2026-06-19"
    }

### 4. Salida controlada

Es la forma que el sistema decide devolver hacia afuera.

No todo lo persistido debe exponerse.

Ejemplo:

    {
      "id": "user_001",
      "name": "Ana Gomez",
      "email": "ana@mail.com"
    }

## Decisión de alcance

ORM Lens no implementa una base de datos real.

La persistencia se representa de forma simulada porque el foco está en mostrar la traducción entre capas.

## Decisión técnica

La primera versión usa HTML, CSS y JavaScript vanilla.

Esto mantiene el sistema legible y evita dependencias innecesarias.

## Criterio de cierre

La versión `v0.1.0` queda cerrada cuando la herramienta permite ver el flujo completo:

entrada cruda → entidad normalizada → representación persistente → salida controlada.