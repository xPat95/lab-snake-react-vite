import { useEffect, useState } from 'react'
import Board from './components/Board'
import Food from './components/Food'
import Score from './components/Score'
import Snake from './components/Snake'
import './App.css'

function App() {
  const boardSize = 20
  const food = { x: 9, y: 4 }
  const score = 0

  const [snake, setSnake] = useState([
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ])
  const [direction, setDirection] = useState({ x: 1, y: 0 })

  useEffect(() => {
    const moveSnake = setInterval(() => {
      setSnake((currentSnake) => {
        const [head] = currentSnake
        const newHead = {
          x: head.x + direction.x,
          y: head.y + direction.y,
        }

        return [newHead, ...currentSnake].slice(0, currentSnake.length)
      })
    }, 200)

    return () => clearInterval(moveSnake)
  }, [direction])

  useEffect(() => {
    const handleKeyDown = (event) => {
      const directions = {
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
      }
      const nextDirection = directions[event.key]

      if (!nextDirection) {
        return
      }

      event.preventDefault()

      setDirection((currentDirection) => {
        const isReverse =
          currentDirection.x + nextDirection.x === 0 &&
          currentDirection.y + nextDirection.y === 0

        return isReverse ? currentDirection : nextDirection
      })
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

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
