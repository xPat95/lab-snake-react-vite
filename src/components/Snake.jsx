function Snake({ snake }) {
  return snake.map((segment, index) => (
    <div
      className="snake-segment"
      key={`${segment.x}-${segment.y}`}
      style={{
        gridColumnStart: segment.x,
        gridRowStart: segment.y,
      }}
      aria-label={index === 0 ? 'Cabeza de la serpiente' : 'Segmento de la serpiente'}
    />
  ))
}

export default Snake
