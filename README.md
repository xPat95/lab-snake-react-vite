# Snake Game con React + Vite

## Descripcion

Este proyecto es una implementacion del juego clasico Snake usando React, Vite y JSX. Fue desarrollado para practicar la creacion de componentes, el uso de props, el manejo de estado con `useState` y la ejecucion de efectos con `useEffect`.

## Tecnologias utilizadas

- React
- Vite
- JavaScript
- JSX
- CSS

## Funcionalidades

- Movimiento automatico de la serpiente.
- Control con flechas del teclado.
- Comida generada en el tablero.
- Crecimiento al comer.
- Puntaje dinamico.
- Colision con paredes.
- Colision consigo misma.
- Mensaje de Game Over.
- Boton para jugar de nuevo.

## Estructura del proyecto

```text
src/
|-- components/
|   |-- Board.jsx
|   |-- Snake.jsx
|   |-- Food.jsx
|   `-- Score.jsx
|-- App.jsx
|-- App.css
|-- main.jsx
`-- index.css
```

## Instalacion

```bash
npm install
```

## Ejecucion

```bash
npm run dev
```

Normalmente la aplicacion se abre en:

```text
http://localhost:5173/
```

## Instrucciones para jugar

- Usar las flechas del teclado para mover la serpiente.
- Comer la comida para crecer y sumar puntos.
- Evitar chocar contra las paredes o contra el propio cuerpo.
- Usar el boton "Jugar de nuevo" para reiniciar despues de perder.

## Notas de implementacion

- El estado del juego se maneja con `useState`.
- El movimiento y los eventos del teclado se manejan con `useEffect`.
- Los datos se pasan a componentes mediante props.
- No se manipula el DOM manualmente.
- La aplicacion esta separada en componentes reutilizables.
