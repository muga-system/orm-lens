# Concepto — ORM Lens

## Idea central

Un ORM es una capa de traducción entre datos externos, entidades de dominio y estructuras de persistencia.

ORM Lens reduce ese proceso a una pieza visual mínima.

El proyecto no implementa un ORM completo. Muestra, de forma controlada, cómo un dato cambia de forma cuando atraviesa distintas responsabilidades dentro de una aplicación.

## Flujo del sistema

La herramienta trabaja sobre cuatro capas.

### 1. Entrada cruda

Es el dato como llega desde afuera del sistema.

Puede venir con espacios innecesarios, formatos inconsistentes o tipos todavía no normalizados.

Ejemplo:

```
{
  "name": "  Ana Gomez ",
  "email": "ANA@MAIL.COM",
  "age": "32"
}
```

### 2. Entidad normalizada

Es el dato después de aplicar reglas internas del dominio.

En esta capa el sistema transforma el dato para poder trabajar con una estructura más segura y predecible.

Ejemplo:

```
{
  "name": "Ana Gomez",
  "email": "ana@mail.com",
  "age": 32
}
```

### 3. Representación persistente

Es la forma que el dato toma cuando se adapta a una estructura similar a almacenamiento.

No tiene por qué ser idéntica a la entidad de dominio.

Ejemplo:

```
{
  "id": "user_001",
  "full_name": "Ana Gomez",
  "email_address": "ana@mail.com",
  "age": 32,
  "created_at": "2026-06-19"
}
```

### 4. Salida controlada

Es la forma que el sistema decide devolver hacia afuera.

No todo lo persistido debe exponerse.

Ejemplo:

```
{
  "id": "user_001",
  "name": "Ana Gomez",
  "email": "ana@mail.com"
}
```

## Responsabilidades separadas

Cada capa tiene una responsabilidad distinta.

La entrada cruda conserva el dato original.

La entidad normalizada representa cómo el sistema necesita trabajar internamente.

La representación persistente adapta la entidad a una forma cercana a almacenamiento.

La salida controlada define qué información puede exponerse hacia afuera.

Esta separación evita mezclar entrada, dominio, persistencia y respuesta pública en una misma estructura.

## Decisión de alcance

ORM Lens no usa backend ni base de datos real.

La persistencia se representa de forma simulada porque el foco está en mostrar la traducción entre capas, no en almacenar registros.

La versión inicial tampoco incluye formularios, múltiples entidades ni edición avanzada.

## Decisión técnica

La primera versión usa HTML, CSS y JavaScript vanilla.

Esta decisión mantiene el sistema legible y evita dependencias innecesarias.

El código separa:

* dato crudo;
* funciones de transformación;
* metadatos simulados de persistencia;
* agrupación del flujo;
* renderizado en pantalla.

## Criterio de cierre

La versión `v0.1.0` queda cerrada cuando la herramienta permite ver el flujo completo:

entrada cruda → entidad normalizada → representación persistente → salida controlada.

Ese criterio ya está cumplido en la versión inicial funcional.
