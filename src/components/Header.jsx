const navigationItems = [
  { label: 'COS / SS26', width: 85 },
  { label: 'NEW COLLECTION', width: 136 },
  { label: 'SPRING SUMMER', width: 127 },
  { label: '2026', width: 39 },
]

function Header() {
  return (
    <header className="hero-header">
      <nav aria-label="COS collection">
        <ul className="hero-header__items">
          {navigationItems.map(({ label, width }) => (
            <li className="hero-header__item" key={label} style={{ width }}>
              {label}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
