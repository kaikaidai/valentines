import { useState, useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'
import './App.css'

type SteakState = 'raw' | 'cutting' | 'cut' | 'grilling' | 'grilled' | 'burnt'
type WheatState = 'raw' | 'prepping' | 'prepped' | 'boiling' | 'boiled' | 'burnt'
type GameState = 'cooking' | 'proposal'

function App() {
  const [steakState, setSteakState] = useState<SteakState>('raw')
  const [wheatState, setWheatState] = useState<WheatState>('raw')
  const [gameState, setGameState] = useState<GameState>('cooking')
  const [proposalAnswer, setProposalAnswer] = useState<'yes' | 'no' | null>(null)
  const [noButtonAttempts, setNoButtonAttempts] = useState(0)
  const [dishMade, setDishMade] = useState(false)

  const [steakProgress, setSteakProgress] = useState(0)
  const [wheatProgress, setWheatProgress] = useState(0)
  const [draggedItem, setDraggedItem] = useState<'steak' | 'wheat' | 'cut-steak' | 'prepped-wheat' | 'grilled-steak' | 'boiled-wheat' | null>(null)

  const [steakOnPlate, setSteakOnPlate] = useState(false)
  const [wheatOnPlate, setWheatOnPlate] = useState(false)

  const steakTimerRef = useRef<number | null>(null)
  const wheatTimerRef = useRef<number | null>(null)

  const canCombine = steakOnPlate && wheatOnPlate

  // Steak cutting timer
  useEffect(() => {
    if (steakState === 'cutting') {
      const startTime = Date.now()
      const cookTime = 3000 // 3 seconds to cut

      steakTimerRef.current = window.setInterval(() => {
        const elapsed = Date.now() - startTime
        const progress = Math.min((elapsed / cookTime) * 100, 100)
        setSteakProgress(progress)

        if (progress >= 100) {
          setSteakState('cut')
          if (steakTimerRef.current) clearInterval(steakTimerRef.current)
        }
      }, 50)

      return () => {
        if (steakTimerRef.current) clearInterval(steakTimerRef.current)
      }
    }
  }, [steakState])

  // Steak grilling timer (with burning)
  useEffect(() => {
    if (steakState === 'grilling') {
      const startTime = Date.now()
      const cookTime = 4000 // 4 seconds to grill
      const burnTime = 7000 // Burns at 7 seconds

      steakTimerRef.current = window.setInterval(() => {
        const elapsed = Date.now() - startTime
        const progress = Math.min((elapsed / cookTime) * 100, 100)
        setSteakProgress(progress)

        if (elapsed >= burnTime) {
          setSteakState('burnt')
          if (steakTimerRef.current) clearInterval(steakTimerRef.current)
        } else if (progress >= 100 && steakState === 'grilling') {
          setSteakState('grilled')
        }
      }, 50)

      return () => {
        if (steakTimerRef.current) clearInterval(steakTimerRef.current)
      }
    }
  }, [steakState])

  // Wheat prepping timer
  useEffect(() => {
    if (wheatState === 'prepping') {
      const startTime = Date.now()
      const cookTime = 2500 // 2.5 seconds to prep

      wheatTimerRef.current = window.setInterval(() => {
        const elapsed = Date.now() - startTime
        const progress = Math.min((elapsed / cookTime) * 100, 100)
        setWheatProgress(progress)

        if (progress >= 100) {
          setWheatState('prepped')
          if (wheatTimerRef.current) clearInterval(wheatTimerRef.current)
        }
      }, 50)

      return () => {
        if (wheatTimerRef.current) clearInterval(wheatTimerRef.current)
      }
    }
  }, [wheatState])

  // Wheat boiling timer (with overcooking)
  useEffect(() => {
    if (wheatState === 'boiling') {
      const startTime = Date.now()
      const cookTime = 4000 // 4 seconds to boil
      const burnTime = 7000 // Burns at 7 seconds

      wheatTimerRef.current = window.setInterval(() => {
        const elapsed = Date.now() - startTime
        const progress = Math.min((elapsed / cookTime) * 100, 100)
        setWheatProgress(progress)

        if (elapsed >= burnTime) {
          setWheatState('burnt')
          if (wheatTimerRef.current) clearInterval(wheatTimerRef.current)
        } else if (progress >= 100 && wheatState === 'boiling') {
          setWheatState('boiled')
        }
      }, 50)

      return () => {
        if (wheatTimerRef.current) clearInterval(wheatTimerRef.current)
      }
    }
  }, [wheatState])

  const handleDragStart = (item: 'steak' | 'wheat' | 'cut-steak' | 'prepped-wheat' | 'grilled-steak' | 'boiled-wheat') => {
    setDraggedItem(item)
  }

  const handleDragEnd = () => {
    setDraggedItem(null)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDropOnBoard = (e: React.DragEvent) => {
    e.preventDefault()
    if (draggedItem === 'steak' && steakState === 'raw') {
      setSteakState('cutting')
      setSteakProgress(0)
    }
    if (draggedItem === 'wheat' && wheatState === 'raw') {
      setWheatState('prepping')
      setWheatProgress(0)
    }
    setDraggedItem(null)
  }

  const handleDropOnGrill = (e: React.DragEvent) => {
    e.preventDefault()
    if (draggedItem === 'cut-steak' && steakState === 'cut') {
      setSteakState('grilling')
      setSteakProgress(0)
    }
    setDraggedItem(null)
  }

  const handleDropOnPot = (e: React.DragEvent) => {
    e.preventDefault()
    if (draggedItem === 'prepped-wheat' && wheatState === 'prepped') {
      setWheatState('boiling')
      setWheatProgress(0)
    }
    setDraggedItem(null)
  }

  const handleDropOnPlate = (e: React.DragEvent) => {
    e.preventDefault()
    if (draggedItem === 'grilled-steak' && steakState === 'grilled' && !steakOnPlate) {
      setSteakOnPlate(true)
    }
    if (draggedItem === 'boiled-wheat' && wheatState === 'boiled' && !wheatOnPlate) {
      setWheatOnPlate(true)
    }
    setDraggedItem(null)
  }

  const handleResetSteak = () => {
    setSteakState('raw')
    setSteakProgress(0)
    if (steakTimerRef.current) clearInterval(steakTimerRef.current)
  }

  const handleResetWheat = () => {
    setWheatState('raw')
    setWheatProgress(0)
    if (wheatTimerRef.current) clearInterval(wheatTimerRef.current)
  }

  useEffect(() => {
    if (canCombine && !dishMade) {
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
  }, [canCombine, dishMade])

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
              <p>You've made me the happiest bubsie!</p>
              <div className="hearts">💕💖💕💖💕</div>
            </div>
          )}
          {proposalAnswer === 'no' && (
            <div className="answer-message">
              <h1>Try again 😈</h1>
              <button className="retry-button" onClick={() => {
                setGameState('cooking')
                setSteakState('raw')
                setWheatState('raw')
                setProposalAnswer(null)
                setNoButtonAttempts(0)
                setDishMade(false)
                setSteakOnPlate(false)
                setWheatOnPlate(false)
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
      <h1 className="title">Iris' Valentine's Kitchen 💖</h1>

      <div className="instructions">
        <p>Cook the perfect meal for your valentine! 🍝</p>
        <p>🥩: Cut → Grill → Plate • 🌾: Prep → Boil → Plate</p>
      </div>

      <div className="kitchen-layout">
        {/* Ingredients Counter */}
        <div className="ingredients-section">
          <h2>Ingredients</h2>
          <div className="ingredients">
            <div
              className={`ingredient ${steakState === 'raw' ? 'draggable' : 'used'}`}
              draggable={steakState === 'raw'}
              onDragStart={() => handleDragStart('steak')}
              onDragEnd={handleDragEnd}
            >
              <div className="ingredient-icon">🥩</div>
              <div className="ingredient-label">Raw Steak</div>
            </div>

            <div
              className={`ingredient ${wheatState === 'raw' ? 'draggable' : wheatState === 'burnt' ? 'burnt' : 'used'}`}
              draggable={wheatState === 'raw'}
              onDragStart={() => handleDragStart('wheat')}
              onDragEnd={handleDragEnd}
            >
              <div className="ingredient-icon">🌾</div>
              <div className="ingredient-label">
                {wheatState === 'burnt' ? 'Burnt! 💀' : 'Raw Wheat'}
              </div>
            </div>
          </div>
        </div>

        {/* Cooking Stations */}
        <div className="stations-section">
          <h2>Cooking Stations</h2>
          <div className="stations">
            {/* Chopping Board */}
            <div
              className={`station chopping-board ${(draggedItem === 'steak' || draggedItem === 'wheat') ? 'drag-over' : ''} ${(steakState === 'cutting' || wheatState === 'prepping') ? 'active' : ''}`}
              onDragOver={handleDragOver}
              onDrop={handleDropOnBoard}
            >
              <div className="station-icon">🔪</div>
              <div className="station-label">Chopping Board</div>

              {steakState === 'cutting' && (
                <div className="cooking-status">
                  <div className="ingredient-cooking">🥩</div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${steakProgress}%` }}
                    />
                  </div>
                  <div className="status-text">Cutting...</div>
                </div>
              )}

              {wheatState === 'prepping' && (
                <div className="cooking-status">
                  <div className="ingredient-cooking">🌾</div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${wheatProgress}%` }}
                    />
                  </div>
                  <div className="status-text">Prepping...</div>
                </div>
              )}

              {steakState === 'cut' && (
                <div
                  className="ingredient-done draggable-done"
                  draggable
                  onDragStart={() => handleDragStart('cut-steak')}
                  onDragEnd={handleDragEnd}
                >
                  <div className="done-icon">🥩🔪</div>
                  <div className="done-label">Cut Steak ✓</div>
                  <div className="drag-hint">Drag to grill!</div>
                </div>
              )}

              {wheatState === 'prepped' && (
                <div
                  className="ingredient-done draggable-done"
                  draggable
                  onDragStart={() => handleDragStart('prepped-wheat')}
                  onDragEnd={handleDragEnd}
                >
                  <div className="done-icon">🌾✂️</div>
                  <div className="done-label">Prepped Wheat ✓</div>
                  <div className="drag-hint">Drag to pot!</div>
                </div>
              )}
            </div>

            {/* Grill */}
            <div
              className={`station grill ${draggedItem === 'cut-steak' ? 'drag-over' : ''} ${steakState === 'grilling' || steakState === 'grilled' ? 'active' : ''} ${steakState === 'burnt' ? 'burnt' : ''}`}
              onDragOver={handleDragOver}
              onDrop={handleDropOnGrill}
            >
              <div className="station-icon">🔥</div>
              <div className="station-label">Grill</div>

              {steakState === 'grilling' && (
                <div className="cooking-status">
                  <div className="ingredient-cooking">🥩🔪</div>
                  <div className="progress-bar">
                    <div
                      className={`progress-fill ${steakProgress > 80 ? 'warning' : ''}`}
                      style={{ width: `${Math.min(steakProgress, 100)}%` }}
                    />
                  </div>
                  <div className="status-text">
                    {steakProgress > 80 ? 'Almost done! 🔥' : 'Grilling...'}
                  </div>
                </div>
              )}

              {steakState === 'grilled' && !steakOnPlate && (
                <div
                  className="ingredient-done draggable-done"
                  draggable
                  onDragStart={() => handleDragStart('grilled-steak')}
                  onDragEnd={handleDragEnd}
                >
                  <div className="done-icon">🥩🔥</div>
                  <div className="done-label">Grilled Steak ✓</div>
                  <div className="drag-hint">Drag to plate!</div>
                </div>
              )}

              {steakState === 'grilled' && steakOnPlate && (
                <div className="ingredient-plated">
                  <div className="plated-label">On plate! ✓</div>
                </div>
              )}

              {steakState === 'burnt' && (
                <div className="ingredient-burnt">
                  <div className="burnt-icon">🥩💀</div>
                  <div className="burnt-label">BURNT!</div>
                  <button className="reset-button" onClick={handleResetSteak}>
                    Try Again
                  </button>
                </div>
              )}
            </div>

            {/* Boiling Pot */}
            <div
              className={`station boiling-pot ${draggedItem === 'prepped-wheat' ? 'drag-over' : ''} ${wheatState === 'boiling' || wheatState === 'boiled' ? 'active' : ''} ${wheatState === 'burnt' ? 'burnt' : ''}`}
              onDragOver={handleDragOver}
              onDrop={handleDropOnPot}
            >
              <div className="station-icon">♨️</div>
              <div className="station-label">Boiling Pot</div>

              {wheatState === 'boiling' && (
                <div className="cooking-status">
                  <div className="ingredient-cooking">🌾✂️</div>
                  <div className="progress-bar">
                    <div
                      className={`progress-fill ${wheatProgress > 80 ? 'warning' : ''}`}
                      style={{ width: `${Math.min(wheatProgress, 100)}%` }}
                    />
                  </div>
                  <div className="status-text">
                    {wheatProgress > 80 ? 'Getting hot! 🔥' : 'Boiling...'}
                  </div>
                </div>
              )}

              {wheatState === 'boiled' && !wheatOnPlate && (
                <div
                  className="ingredient-done draggable-done"
                  draggable
                  onDragStart={() => handleDragStart('boiled-wheat')}
                  onDragEnd={handleDragEnd}
                >
                  <div className="done-icon">🍝</div>
                  <div className="done-label">Pasta ✓</div>
                  <div className="drag-hint">Drag to plate!</div>
                </div>
              )}

              {wheatState === 'boiled' && wheatOnPlate && (
                <div className="ingredient-plated">
                  <div className="plated-label">On plate! ✓</div>
                </div>
              )}

              {wheatState === 'burnt' && (
                <div className="ingredient-burnt">
                  <div className="burnt-icon">🌾💀</div>
                  <div className="burnt-label">BURNT!</div>
                  <button className="reset-button" onClick={handleResetWheat}>
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Plating Station */}
        <div className="plating-section">
          <h2>Serving</h2>
          <div
            className={`station plating-station ${(draggedItem === 'grilled-steak' || draggedItem === 'boiled-wheat') ? 'drag-over' : ''} ${(steakOnPlate || wheatOnPlate) ? 'active' : ''}`}
            onDragOver={handleDragOver}
            onDrop={handleDropOnPlate}
          >
            <div className="station-icon">🍽️</div>
            <div className="station-label">Plate</div>

            {!steakOnPlate && !wheatOnPlate && (
              <div className="plate-hint">Drag prepared ingredients here!</div>
            )}

            <div className="plate-contents">
              {steakOnPlate && (
                <div className="plated-item">
                  <span>🥩🔥</span>
                </div>
              )}
              {wheatOnPlate && (
                <div className="plated-item">
                  <span>🍝</span>
                </div>
              )}
            </div>

            {steakOnPlate && wheatOnPlate && !dishMade && (
              <div className="combining">
                <div className="combining-animation">✨ Combining... ✨</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {dishMade && (
        <div className="dish-complete">
          <div className="dish-icon">🍝</div>
          <div className="dish-label">Perfect Valentine's Dish!</div>
        </div>
      )}

      <div className="target-section">
        <h3>Target Dish: Steak & Pasta 🍝</h3>
        <div className="progress-steps">
          <div className={`step ${steakState === 'cut' || steakState === 'grilling' || steakState === 'grilled' ? 'complete' : ''}`}>
            🥩 Cut Steak {(steakState === 'cut' || steakState === 'grilling' || steakState === 'grilled') && '✓'}
          </div>
          <div className={`step ${steakState === 'grilled' ? 'complete' : ''}`}>
            🔥 Grill Steak {steakState === 'grilled' && '✓'}
          </div>
          <div className={`step ${wheatState === 'prepped' || wheatState === 'boiling' || wheatState === 'boiled' ? 'complete' : ''}`}>
            🌾 Prep Wheat {(wheatState === 'prepped' || wheatState === 'boiling' || wheatState === 'boiled') && '✓'}
          </div>
          <div className={`step ${wheatState === 'boiled' ? 'complete' : ''}`}>
            ♨️ Boil Pasta {wheatState === 'boiled' && '✓'}
          </div>
          <div className={`step ${steakOnPlate && wheatOnPlate ? 'complete' : ''}`}>
            🍽️ Plate Both {steakOnPlate && wheatOnPlate && '✓'}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
