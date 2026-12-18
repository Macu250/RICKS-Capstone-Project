/**
 * @file Tab buttons at the top of the app
 */

import tabs from '../data/tabs'
import './NavBar.css'

/**
 * Shows a button for each tab
 * @param {object} props
 * @param {string} props.activeTab - Open tab id
 * @param {function(string): void} props.onTabChange - Changes the tab
 * @returns {JSX.Element} The navigation bar
 */
function NavBar({ activeTab, onTabChange }) {
  return (
    <nav className="navbar">
      {tabs.map((tab) => {
        // Give the selected tab an extra class so it can be highlighted
        let className = 'nav-button'
        if (tab.id === activeTab) {
          className = 'nav-button active'
        }

        return (
          <button
            key={tab.id}
            className={className}
            onClick={() => onTabChange(tab.id)}
          >
            <span className="nav-icon">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

export default NavBar