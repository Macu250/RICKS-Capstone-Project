/**
 * @file Menu button with links to About, Privacy, and Feedback
 */

import { useState } from 'react'
import './InfoMenu.css'

/**
 * Menu button with a dropdown of links
 * @param {object} props
 * @param {function(string): void} props.onTabChange - Changes the tab
 * @returns {JSX.Element} The menu
 */
function InfoMenu({ onTabChange }) {
  const [open, setOpen] = useState(false)

  /**
   * Opens a page and closes the dropdown
   * @param {string} page - Page id
   */
  function changePage(page) {
    onTabChange(page)
    setOpen(false)
  }

  return (
    <div className="info-menu">
      <button
        type="button"
        className="info-menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Open information menu"
        aria-expanded={open}
      >
        ☰
      </button>

      {open && (
        <div className="info-menu-dropdown">
          <button
            type="button"
            onClick={() => changePage('about')}
          >
            About
          </button>

          <button
            type="button"
            onClick={() => changePage('privacy')}
          >
            Privacy
          </button>

          <button
            type="button"
            onClick={() => changePage('feedback')}
          >
            Feedback
          </button>
        </div>
      )}
    </div>
  )
}

export default InfoMenu
