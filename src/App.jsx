import { useState } from 'react'
import Content from './components/Content.jsx'
import Header from './components/Header.jsx'
import Reservations from './components/Reservations.jsx'
import Sidebare from './components/Sidebare.jsx'
import Vehicles from './components/Vehicles.jsx'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Tableau de bord')
  const headerTitle = activePage === 'Réservations'
    ? 'Réservations / Nouvelle réservation'
    : activePage

  return (
    <div className="dashboard">
      <Sidebare activePage={activePage} onNavigate={setActivePage} />
      <div className="dashboard-main">
        <Header title={headerTitle} />
        {activePage === 'Tableau de bord' && <Content />}
        {activePage === 'Véhicules' && <Vehicles />}
        {activePage === 'Réservations' && <Reservations />}
      </div>
    </div>
  )
}

export default App
