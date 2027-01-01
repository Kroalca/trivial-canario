# Mano a mano

Trivial web para jugar en familia, de 2 a 6 equipos, con sabor canario.

**Jugar:** https://kroalca.github.io/trivial-canario/

## Cómo se juega

1. Pon los nombres de los equipos y reparte.
2. En cada turno salen tres cartas: fácil (10 puntos), media (20) y difícil (30).
3. Si el equipo falla, hay rebote: el siguiente puede responder por la mitad de puntos.
4. La última ronda vale doble. Gana quien más puntos tenga.

La partida se guarda en el dispositivo por si hay que dejarla a medias.

## Cambiar o añadir preguntas

Están en `docs/js/preguntas/`, un archivo por tema. Cada fila es:

```js
['¿Pregunta?', ['Correcta', 'Falsa', 'Falsa', 'Falsa'], 'Dato que se enseña al final.'],
```

Mantén al menos 10 por tema y nivel, y añade las nuevas al final de su lista. Si cambias la cantidad, actualiza también la prueba que las cuenta.

## Desarrollo

Sin dependencias ni compilación. La web es la carpeta `docs/`.

```bash
python3 -m http.server 5188 --directory docs
```

```bash
npm test
```

Tipografías: Sansita y Asap, de Omnibus-Type (SIL Open Font License).
