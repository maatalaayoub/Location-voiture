const pages = [
  'Tableau de bord',
  'Véhicules',
  'Réservations',
  'Clients',
  'Contrats',
  'Paiements',
  'Utilisateurs',
]

function Sidebare({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#" aria-label="AutoLoc accueil">
        <span className="brand-mark">A</span>
        <span className="brand-name">AutoLoc</span>
      </a>

      <nav className="sidebar-nav" aria-label="Navigation principale">
        {pages.map((page) => (
          <button
            className={`nav-item${activePage === page ? ' is-active' : ''}`}
            key={page}
            type="button"
            aria-current={activePage === page ? 'page' : undefined}
            onClick={() => onNavigate(page)}
          >
            <span className="nav-icon" aria-hidden="true" />
            <span>{page}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-profile">
        <span className="profile-avatar">SM</span>
        <span className="profile-details">
          <strong>Saïd M.</strong>
          <small>Gérant · Agence Fès</small>
        </span>
      </div>
    </aside>
  )
}

export default Sidebare