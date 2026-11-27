const quickLinks = [
  { href: '#/collection', label: 'NEW', number: '01' },
  { href: '#/stories/campaign', label: 'EDIT', number: '02' },
  { href: '#/home/stories', label: 'STORIES', number: '03' },
  { href: '#/home/design', label: 'DESIGN', number: '04' },
]

function MobileQuickNav() {
  return (
    <nav aria-label="Explore COS" className="mobile-quick-nav">
      {quickLinks.map(({ href, label, number }) => (
        <a className="mobile-quick-nav__link" href={href} key={label}>
          <span className="mobile-quick-nav__number">{number}</span>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  )
}

export default MobileQuickNav
