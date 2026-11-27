import { useEffect, useState } from 'react'

const navigationItems = [
  { href: '#/home/top', label: 'COS / SS26', width: 85 },
  { href: '#/collection', label: 'NEW COLLECTION', width: 136 },
  { href: '#/stories/campaign', label: 'SPRING SUMMER', width: 127 },
  { href: '#/home/design', label: '2026', width: 39 },
]

function Header() {
  const [isCompact, setIsCompact] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const compactQuery = window.matchMedia('(max-width: 1200px)')
    const updateCompactState = () => {
      setIsCompact(compactQuery.matches)
      if (!compactQuery.matches) setIsMenuOpen(false)
    }

    updateCompactState()
    compactQuery.addEventListener('change', updateCompactState)
    return () => compactQuery.removeEventListener('change', updateCompactState)
  }, [])

  useEffect(() => {
    if (!isCompact || !isMenuOpen) return undefined

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    const closeOnRouteChange = () => setIsMenuOpen(false)

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    window.addEventListener('hashchange', closeOnRouteChange)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('hashchange', closeOnRouteChange)
    }
  }, [isCompact, isMenuOpen])

  return (
    <header className={`hero-header${isMenuOpen ? ' hero-header--open' : ''}`}>
      <a className="hero-header__mobile-brand" href="#/home/top">COS / SS26</a>
      <button
        aria-controls="cos-home-navigation"
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        className="hero-header__menu-button"
        onClick={() => setIsMenuOpen((open) => !open)}
        type="button"
      >
        <span />
        <span />
      </button>
      <nav
        aria-label="COS collection"
        hidden={isCompact && !isMenuOpen}
        id="cos-home-navigation"
      >
        <ul className="hero-header__items">
          {navigationItems.map(({ href, label, width }) => (
            <li className="hero-header__item" key={label} style={{ width }}>
              <a href={href} onClick={() => setIsMenuOpen(false)}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
