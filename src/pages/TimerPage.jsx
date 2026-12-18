/**
 * @file Timer page with music
 */

import { useState, useEffect, useRef } from 'react'
import './TimerPage.css'

const presetMinutes = [1, 3, 5, 10, 15, 20]

/**
 * Turns seconds into mm:ss
 * @param {number} totalSeconds - Seconds
 * @returns {string} Time as mm:ss
 */
function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  const minutesText = String(minutes).padStart(2, '0')
  const secondsText = String(seconds).padStart(2, '0')

  return minutesText + ':' + secondsText
}

/**
 * Shows the timer
 * @returns {JSX.Element} The Timer page
 */
function TimerPage() {
  const [totalSeconds, setTotalSeconds] = useState(5 * 60)
  const [secondsLeft, setSecondsLeft] = useState(5 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const backgroundMusic = useRef(null)
  const [volume, setVolume] = useState(0.5)

  // While the timer is running will take one second off every second
  useEffect(() => {
    if (!isRunning) {
      return
    }

    const timeoutId = setTimeout(() => {
      const newSecondsLeft = secondsLeft - 1
      setSecondsLeft(newSecondsLeft)

      if (newSecondsLeft === 0) {
        setIsRunning(false)
      }
    }, 1000)

    return () => clearTimeout(timeoutId)
  }, [isRunning, secondsLeft])

  // While the timer is running will play music

  useEffect(() => {
  if (!backgroundMusic.current) {
      return
  }
  if (isRunning) {
    backgroundMusic.current.play().catch((error) => {
      console.log('backgroundMusic broke: ', error)
    })
  } else {
    backgroundMusic.current.pause()
  }
  }, [isRunning])

  // Volume controls for music

  useEffect(() => {
    if (backgroundMusic.current) {
        backgroundMusic.current.volume = volume
    }
  }, [volume])

  /**
   * Set a preset time
   * @param {number} minutes - Minutes
   */
  function handlePresetClick(minutes) {
    const seconds = minutes * 60
    setTotalSeconds(seconds)
    setSecondsLeft(seconds)
    setIsRunning(false)
  }

  /**
   * Start or pause
   * Restart if finished
   */
  function handleStartPause() {
    // If the timer already finished, start it again from the beginning
    if (secondsLeft === 0) {
      setSecondsLeft(totalSeconds)
    }
    setIsRunning(!isRunning)
  }

  /**
   * Reset the timer
   */
  function handleReset() {
    setIsRunning(false)
    setSecondsLeft(totalSeconds)
  }

  let startButtonText = 'Start'
  if (isRunning) {
    startButtonText = 'Pause'
  }

  return (
    <div>
      <div className="page-header">
        <h2>Timer</h2>
      </div>

      {/* Background music */}
    <audio
      ref={backgroundMusic}
      src={`${import.meta.env.BASE_URL}04-Meydan-Surreal-Forest(chosic.com).mp3`}
      loop
    />

      <section className="card timer-card">
        {/* Preset time buttons */}
        <div className="preset-buttons">
          {presetMinutes.map((minutes) => {
            let className = 'preset-button'
            if (minutes * 60 === totalSeconds) {
              className = 'preset-button active'
            }

            return (
              <button
                key={minutes}
                className={className}
                onClick={() => handlePresetClick(minutes)}
              >
                {minutes} min
              </button>
            )
          })}
        </div>

        {/* Time left */}
        <div className="timer-text">{formatTime(secondsLeft)}</div>

        {/* Controls */}
        <div className="timer-controls">
          <button className="button" onClick={handleStartPause}>
            {startButtonText}
          </button>
          <button className="button button-soft" onClick={handleReset}>
            Reset
          </button>
        </div>
        <div className="music-controls">
  <label htmlFor="music-volume">Music Volume</label>

  <input
    id="music-volume"
    type="range"
    min="0"
    max="1"
    step="0.01"
    value={volume}
    onChange={(e) => setVolume(Number(e.target.value))}
  />
</div>
      </section>
    </div>
  )
}

export default TimerPage