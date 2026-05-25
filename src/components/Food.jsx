function Food({ food }) {
  return (
    <div
      className="food"
      style={{
        gridColumnStart: food.x,
        gridRowStart: food.y,
      }}
      aria-label="Comida"
    />
  )
}

export default Food
