# Diseño: Mano a mano

El juego es una baraja española sobre una mesa azul.

- **Mesa** `#0d4a94`, honda `#093871`, texto secundario `#cfe2fb`.
- **Naipe** blanco, tinta `#14213d`, marco `#1d5fb8`. Los cortes del marco (la «pinta») dicen la dificultad: uno, dos o tres.
- **Amarillo** `#f7be16`: en la mesa, solo puntos y acción principal. Dentro de los dibujos es un color de naipe más.
- **Rojo** `#cf2a2a`: índice de la carta, fallo y salir. **Verde** `#1b7f45`: acierto. Acierto y fallo llevan siempre icono.
- **Blanco** en el marcador y los selectores: lo que está activo.
- **Letra:** Sansita 700 para títulos, puntos y preguntas; Asap para lo demás.
- **Dibujos:** SVG propios, trazo de 3,5 sobre 120, colores planos de naipe (`docs/js/dibujos.js`).
- **Movimiento:** se destapan las cartas y la elegida crece hasta ser la pregunta. Nada más, y se apaga con movimiento reducido.
