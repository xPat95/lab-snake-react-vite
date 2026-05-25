import { useCallback, useRef, useEffect, useState } from 'react'
import Board from './components/Board'
import Food from './components/Food'
import Score from './components/Score'
import Snake from './components/Snake'
import './App.css'

function App() {
  const boardSize = 20
  const initialSnake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ]
  const initialDirection = { x: 1, y: 0 }

  const [snake, setSnake] = useState(initialSnake)
  const [direction, setDirection] = useState(initialDirection)
  const [food, setFood] = useState({ x: 14, y: 10 })
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const currentDirectionRef = useRef(initialDirection)
  const directionChangedRef = useRef(false)

  const generateFood = useCallback(
    (snakeSegments) => {
      const availablePositions = []

      for (let y = 1; y <= boardSize; y += 1) {
        for (let x = 1; x <= boardSize; x += 1) {
          const isSnakePosition = snakeSegments.some(
            (segment) => segment.x === x && segment.y === y,
          )

          if (!isSnakePosition) {
            availablePositions.push({ x, y })
          }
        }
      }

      const randomIndex = Math.floor(Math.random() * availablePositions.length)

      return availablePositions[randomIndex] ?? { x: 1, y: 1 }
    },
    [boardSize],
  )

  const restartGame = () => {
    setSnake(initialSnake)
    setDirection(initialDirection)
    currentDirectionRef.current = initialDirection
    directionChangedRef.current = false
    setScore(0)
    setFood(generateFood(initialSnake))
    setGameOver(false)
  }

  useEffect(() => {
    if (gameOver) {
      return undefined
    }

    const moveSnake = setInterval(() => {
      setSnake((currentSnake) => {
        const [head] = currentSnake
        const newHead = {
          x: head.x + direction.x,
          y: head.y + direction.y,
        }
        const hitWall =
          newHead.x < 1 ||
          newHead.x > boardSize ||
          newHead.y < 1 ||
          newHead.y > boardSize
        const hitSelf = currentSnake.some(
          (segment) => segment.x === newHead.x && segment.y === newHead.y,
        )

        if (hitWall || hitSelf) {
          setGameOver(true)

          return currentSnake
        }

        const snakeWithNewHead = [newHead, ...currentSnake]
        const ateFood = newHead.x === food.x && newHead.y === food.y

        if (ateFood) {
          setScore((currentScore) => currentScore + 1)
          setFood(generateFood(snakeWithNewHead))

          return snakeWithNewHead
        }

        return snakeWithNewHead.slice(0, currentSnake.length)
      })

      directionChangedRef.current = false
    }, 200)

    return () => clearInterval(moveSnake)
  }, [boardSize, direction, food, gameOver, generateFood])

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

      if (directionChangedRef.current) {
        return
      }

      const currentDirection = currentDirectionRef.current
      const isReverse =
        currentDirection.x + nextDirection.x === 0 &&
        currentDirection.y + nextDirection.y === 0

      if (isReverse) {
        return
      }

      directionChangedRef.current = true
      currentDirectionRef.current = nextDirection
      setDirection(nextDirection)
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
        {gameOver && (
          <div className="game-over">
            <h2>Game Over</h2>
            <p>Puntaje final: {score}</p>
            <button type="button" onClick={restartGame}>
              Jugar de nuevo
            </button>
          </div>
        )}
      </section>
    </main>
  )
}

export default App
