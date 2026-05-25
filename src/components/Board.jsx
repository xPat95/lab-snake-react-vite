function Board({ boardSize, children }) {
  const boardStyle = {
    gridTemplateColumns: `repeat(${boardSize}, 1fr)`,
    gridTemplateRows: `repeat(${boardSize}, 1fr)`,
  }

  return (
    <div className="board" style={boardStyle}>
      {children}
    </div>
  )
}

export default Board
