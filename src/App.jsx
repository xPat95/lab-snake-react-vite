import Board from './components/Board'
import Food from './components/Food'
import Score from './components/Score'
import Snake from './components/Snake'
import './App.css'

function App() {
  const boardSize = 12
  const snake = [
    { x: 6, y: 6 },
    { x: 5, y: 6 },
    { x: 4, y: 6 },
  ]
  const food = { x: 9, y: 4 }
  const score = 0

  return (
    <main className="app">
      <section className="game">
        <h1>Snake Game</h1>
        <Score score={score} />
        <Board boardSize={boardSize}>
          <Snake snake={snake} />
          <Food food={food} />
        </Board>
      </section>
    </main>
  )
}

export default App
