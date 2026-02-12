import { useState } from 'react'
import confetti from 'canvas-confetti'
import './App.css'

type IngredientState = 'raw' | 'prepared'
type GameState = 'cooking' | 'proposal'

function App() {
  const [steakState, setSteakState] = useState<IngredientState>('raw')
  const [potatoState, setPotatoState] = useState<IngredientState>('raw')
  const [selectedIngredient, setSelectedIngredient] = useState<'steak' | 'potato' | null>(null)
  const [gameState, setGameState] = useState<GameState>('cooking')
  const [proposalAnswer, setProposalAnswer] = useState<'yes' | 'no' | null>(null)
  const [noButtonAttempts, setNoButtonAttempts] = useState(0)
  const [dishMade, setDishMade] = useState(false)

  const canCombine = steakState === 'prepared' && potatoState === 'prepared'

  const handleCut = () => {
    if (selectedIngredient === 'steak' && steakState === 'raw') {
      setSteakState('prepared')
      setSelectedIngredient(null)
    }
  }

  const handleBoil = () => {
    if (selectedIngredient === 'potato' && potatoState === 'raw') {
      setPotatoState('prepared')
      setSelectedIngredient(null)
    }
  }

  const handleCombine = () => {
    if (canCombine) {
      setDishMade(true)
      // Confetti celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff69b4', '#ff1493', '#ff69b4', '#ffc0cb']
      })
      setTimeout(() => {
        setGameState('proposal')
      }, 1500)
    }
  }

  const handleYes = () => {
    setProposalAnswer('yes')
    // Extra confetti for yes!
    const duration = 3 * 1000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff69b4', '#ff1493', '#ffc0cb', '#ff0000']
      })
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff69b4', '#ff1493', '#ffc0cb', '#ff0000']
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }
    frame()
  }

  const handleNo = () => {
    if (noButtonAttempts < 2) {
      setNoButtonAttempts(noButtonAttempts + 1)
    } else {
      setProposalAnswer('no')
    }
  }

  const getNoButtonStyle = () => {
    if (noButtonAttempts === 0) {
      return {}
    } else if (noButtonAttempts === 1) {
      return {
        position: 'absolute' as const,
        right: '20px',
        top: '20px'
      }
    } else {
      return {
        position: 'absolute' as const,
        left: '20px',
        bottom: '20px'
      }
    }
  }

  if (gameState === 'proposal') {
    return (
      <div className="proposal-container">
        <div className="proposal-modal">
          {proposalAnswer === null && (
            <>
              <h1>Will you be my valentine 💖</h1>
              <h2>(and overcooked partner)?</h2>
              <div className="button-container">
                <button className="yes-button" onClick={handleYes}>
                  Yes! 💕
                </button>
                <button
                  className="no-button"
                  onClick={handleNo}
                  style={getNoButtonStyle()}
                >
                  No
                </button>
              </div>
            </>
          )}
          {proposalAnswer === 'yes' && (
            <div className="answer-message">
              <h1>YAY!!! 🎉💖🎉</h1>
              <p>You've made me the happiest person!</p>
              <div className="hearts">💕💖💕💖💕</div>
            </div>
          )}
          {proposalAnswer === 'no' && (
            <div className="answer-message">
              <h1>Try again 😈</h1>
              <button className="retry-button" onClick={() => {
                setGameState('cooking')
                setSteakState('raw')
                setPotatoState('raw')
                setSelectedIngredient(null)
                setProposalAnswer(null)
                setNoButtonAttempts(0)
                setDishMade(false)
              }}>
                Start Over
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="game-container">
      <h1 className="title">Valentine's Kitchen 💖</h1>

      <div className="instructions">
        <p>Make the perfect Valentine's dish! 🍝</p>
        <p>Select an ingredient, then use an action</p>
      </div>

      <div className="ingredients-section">
        <h2>Ingredients:</h2>
        <div className="ingredients">
          <div
            className={`ingredient ${selectedIngredient === 'steak' ? 'selected' : ''} ${steakState === 'prepared' ? 'prepared' : ''}`}
            onClick={() => setSelectedIngredient('steak')}
          >
            <div className="ingredient-icon">
              {steakState === 'raw' ? '🥩' : '🥩🔪'}
            </div>
            <div className="ingredient-label">
              {steakState === 'raw' ? 'Raw Steak' : 'Cut Steak'}
            </div>
          </div>

          <div
            className={`ingredient ${selectedIngredient === 'potato' ? 'selected' : ''} ${potatoState === 'prepared' ? 'prepared' : ''}`}
            onClick={() => setSelectedIngredient('potato')}
          >
            <div className="ingredient-icon">
              {potatoState === 'raw' ? '🥔' : '🥔♨️'}
            </div>
            <div className="ingredient-label">
              {potatoState === 'raw' ? 'Raw Potato' : 'Boiled Potato'}
            </div>
          </div>
        </div>
      </div>

      <div className="actions-section">
        <h2>Actions:</h2>
        <div className="actions">
          <button
            className="action-button"
            onClick={handleCut}
            disabled={selectedIngredient !== 'steak' || steakState === 'prepared'}
          >
            🔪 Cut
          </button>
          <button
            className="action-button"
            onClick={handleBoil}
            disabled={selectedIngredient !== 'potato' || potatoState === 'prepared'}
          >
            ♨️ Boil
          </button>
        </div>
      </div>

      {canCombine && !dishMade && (
        <div className="combine-section">
          <button className="combine-button" onClick={handleCombine}>
            ✨ Combine into 🍝 ✨
          </button>
        </div>
      )}

      {dishMade && (
        <div className="dish-complete">
          <div className="dish-icon">🍝</div>
          <div className="dish-label">Perfect Valentine's Dish!</div>
        </div>
      )}

      <div className="target-section">
        <h3>Target Dish: 🍝</h3>
        <div className="progress">
          <div className={`step ${steakState === 'prepared' ? 'complete' : ''}`}>
            Step 1: Cut Steak {steakState === 'prepared' && '✓'}
          </div>
          <div className={`step ${potatoState === 'prepared' ? 'complete' : ''}`}>
            Step 2: Boil Potato {potatoState === 'prepared' && '✓'}
          </div>
          <div className={`step ${dishMade ? 'complete' : ''}`}>
            Step 3: Combine {dishMade && '✓'}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
