/**
 * @file Goals page
 * Goals are saved in localStorage
 */

import { useState, useEffect } from 'react'
import './Goals.css'

const STORAGE_KEY = 'chronic-pain-goals-v2'

/**
 * Makes a date key
 * @param {Date} date - The date
 * @returns {string} Date as YYYY-MM-DD
 */
function getDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

/**
 * Gets the last seven days
 * @returns {Array<{key: string, label: string, isToday: boolean}>} The days
 */
function getRollingDays() {
  const today = new Date()
  const days = []

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(today.getDate() - i)

    days.push({
      key: getDateKey(date),
      label: date.toLocaleDateString('en-US', {
        weekday: 'short'
      }),
      isToday: i === 0
    })
  }

  return days
}

/**
 * Shows the goals table
 * @returns {JSX.Element} The Goals page
 */
function GoalsPage() {
  const [goals, setGoals] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
    } catch {
      return []
    }
  })

  const [newGoal, setNewGoal] = useState('')
  const [days, setDays] = useState(getRollingDays)

  // Update the rolling calendar when the date changes
  useEffect(() => {
    /**
     * Update days if the date changed
     */
    function updateDays() {
      setDays((previousDays) => {
        const updatedDays = getRollingDays()

        if (previousDays[6].key === updatedDays[6].key) {
          return previousDays
        }

        return updatedDays
      })
    }

    const interval = setInterval(updateDays, 1000)

    // Update when the user returns to the app
    window.addEventListener('focus', updateDays)
    document.addEventListener('visibilitychange', updateDays)

    return () => {
      clearInterval(interval)
      window.removeEventListener('focus', updateDays)
      document.removeEventListener('visibilitychange', updateDays)
    }
  }, [])

  /**
   * Save goals
   * @param {Array<object>} updatedGoals - The goals
   */
  function saveGoals(updatedGoals) {
    setGoals(updatedGoals)
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedGoals)
    )
  }

  /**
   * Add a goal
   * @param {Event} event - Form submit event
   */
  function addGoal(event) {
    event.preventDefault()

    const name = newGoal.trim()
    if (!name) return

    const goal = {
      id: crypto.randomUUID(),
      name: name,
      days: {}
    }

    saveGoals([...goals, goal])
    setNewGoal('')
  }

  /**
   * Change a cell to empty, check, or X
   * @param {string} goalId - Goal id
   * @param {string} day - Date key
   */
  function cycleCell(goalId, day) {
    const updatedGoals = goals.map((goal) => {
      if (goal.id !== goalId) return goal

      const updatedDays = { ...goal.days }
      const current = updatedDays[day]

      if (!current) {
        updatedDays[day] = 'done'
      } else if (current === 'done') {
        updatedDays[day] = 'missed'
      } else {
        delete updatedDays[day]
      }

      return { ...goal, days: updatedDays }
    })

    saveGoals(updatedGoals)
  }

  /**
   * Delete a goal
   * @param {string} goalId - Goal id
   */
  function removeGoal(goalId) {
    if (window.confirm('Delete this goal?')) {
      saveGoals(goals.filter((goal) => goal.id !== goalId))
    }
  }

  /**
   * Clear all marks
   */
  function clearAll() {
    if (window.confirm('Clear all marked cells? Your goals will remain.')) {
      const updatedGoals = goals.map((goal) => ({
        ...goal,
        days: {}
      }))

      saveGoals(updatedGoals)
    }
  }

  return (
    <main className="goals-page">
      <div className="page-header">
        <h2>My Goals</h2>
        <p>Track your progress one day at a time.</p>
      </div>

      <form className="goals-add" onSubmit={addGoal}>
        <label htmlFor="new-goal">Add a new goal</label>

        <div className="goals-add-row">
          <input
            id="new-goal"
            value={newGoal}
            onChange={(event) => setNewGoal(event.target.value)}
            placeholder="Enter a goal"
            maxLength={100}
          />

          <button type="submit" disabled={!newGoal.trim()}>
            Add Goal
          </button>
        </div>
      </form>

      <section className="goals-tracker">
        <div className="goals-tracker-top">
          <h2>Weekly Goals</h2>

          <button
            type="button"
            className="goals-clear"
            onClick={clearAll}
            disabled={goals.length === 0}
          >
            Clear All
          </button>
        </div>

        {goals.length === 0 ? (
          <p className="goals-empty">
            No goals yet. Add your first goal above.
          </p>
        ) : (
          <div className="goals-table-scroll">
            <table className="goals-table">
              <thead>
                <tr>
                  <th scope="col">Goal</th>

                  {days.map((day) => (
                    <th
                      scope="col"
                      key={day.key}
                      className={day.isToday ? 'goals-today' : ''}
                    >
                      {day.label}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {goals.map((goal) => (
                  <tr key={goal.id}>
                    <th scope="row">
                      <div className="goals-name">
                        <span>{goal.name}</span>

                        <button
                          type="button"
                          className="goals-delete"
                          onClick={() => removeGoal(goal.id)}
                          title="Delete goal"
                          aria-label={`Delete ${goal.name}`}
                        >
                          ×
                        </button>
                      </div>
                    </th>

                    {days.map((day) => {
                      const status = goal.days[day.key] || 'empty'

                      return (
                        <td key={day.key}>
                          <button
                            type="button"
                            className={`goals-cell goals-cell--${status}`}
                            onClick={() => cycleCell(goal.id, day.key)}
                            aria-label={`${goal.name}, ${day.label}, ${day.key}: ${status}`}
                          >
                            {status === 'done'
                              ? '✓'
                              : status === 'missed'
                                ? '×'
                                : ''}
                          </button>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <p className="goals-hint">
        Click once for ✓, twice for ×, and three times to clear.
      </p>

      <p className="goals-privacy">
        Your goals and progress are saved locally on this device.
      </p>
    </main>
  )
}

export default GoalsPage