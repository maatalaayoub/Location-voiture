import {
  clients,
  marques,
  paiements,
  reservations,
  types,
  voitures,
} from '../data/donnees_autoloc.js'

const moneyFormatter = new Intl.NumberFormat('fr-MA', {
  maximumFractionDigits: 0,
})

const monthFormatter = new Intl.DateTimeFormat('fr-FR', {
  month: 'short',
  year: 'numeric',
})

const shortDateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'short',
})

const monthlyRevenue = paiements.reduce((totals, paiement) => {
  const month = paiement.Pai_Date.slice(0, 7)
  totals.set(month, (totals.get(month) ?? 0) + paiement.Pai_Montant)
  return totals
}, new Map())

const revenueMonths = [...monthlyRevenue.entries()]
  .sort(([monthA], [monthB]) => monthA.localeCompare(monthB))
  .map(([month, total]) => ({
    month,
    total,
    label: monthFormatter.format(new Date(`${month}-01T12:00:00`)),
  }))

const maxMonthlyRevenue = Math.max(...revenueMonths.map(({ total }) => total), 1)
const latestMonth = revenueMonths[revenueMonths.length - 1]

const carCountsByType = types.map((type) => {
  const cars = voitures.filter((car) => car.typeid === type.typeid)
  const rented = cars.filter((car) => car.statut === 'Louée').length

  return {
    name: type.typenom,
    occupancy: cars.length ? Math.round((rented / cars.length) * 100) : 0,
  }
})

const recentReturns = [...reservations]
  .filter((reservation) => reservation.Res_Statut !== 'Annulée')
  .sort((a, b) => b.Res_Retour.localeCompare(a.Res_Retour))
  .slice(0, 4)

const summaryCards = [
  {
    label: 'Véhicules au total',
    value: voitures.length,
    detail: 'Dans la flotte',
    tone: 'slate',
  },
  {
    label: 'Disponibles',
    value: voitures.filter((car) => car.statut === 'Disponible').length,
    detail: 'Prêts à louer',
    tone: 'green',
  },
  {
    label: 'Locations en cours',
    value: reservations.filter((reservation) => reservation.Res_Statut === 'En cours').length,
    detail: 'Réservations actives',
    tone: 'orange',
  },
  {
    label: 'Revenus mensuels',
    value: latestMonth ? `${moneyFormatter.format(latestMonth.total)} DH` : '0 DH',
    detail: latestMonth?.label ?? 'Aucun paiement',
    tone: 'teal',
  },
]

function RevenueChart() {
  const halfRevenue = Math.round(maxMonthlyRevenue / 2)

  return (
    <section className="dashboard-card revenue-card">
      <h2 className="card-title">Revenus mensuels (en DH)</h2>
      {revenueMonths.length ? (
        <div className="revenue-chart" aria-label="Revenus par mois">
          <div className="chart-y-labels" aria-hidden="true">
            <span>{moneyFormatter.format(maxMonthlyRevenue)}</span>
            <span>{moneyFormatter.format(halfRevenue)}</span>
            <span>0</span>
          </div>
          <div className="chart-plot">
            <div className="chart-grid chart-grid-top" />
            <div className="chart-grid chart-grid-middle" />
            <div className="chart-grid chart-grid-bottom" />
            <div className="chart-columns">
              {revenueMonths.map(({ month, total, label }) => (
                <div className="chart-column" key={month}>
                  <div className="chart-bar-track">
                    <div
                      className="chart-bar"
                      style={{ height: `${(total / maxMonthlyRevenue) * 100}%` }}
                      title={`${moneyFormatter.format(total)} DH`}
                    />
                  </div>
                  <span className="chart-month">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <p className="empty-chart">Aucun paiement enregistré.</p>
      )}
    </section>
  )
}

function ReturnsCard() {
  return (
    <section className="dashboard-card returns-card">
      <h2 className="card-title">Retours du planning</h2>
      {recentReturns.length ? (
        <ul className="returns-list">
          {recentReturns.map((reservation) => {
            const client = clients.find((item) => item.Cli_Id === reservation.Cli_Id)
            const car = voitures.find((item) => item.id === reservation.Voi_Id)
            const brand = marques.find((item) => item.marqueid === car?.marqueid)
            const statusClass = reservation.Res_Statut === 'Terminée' ? 'is-complete' : ''

            return (
              <li className="return-item" key={reservation.Res_Id}>
                <span className="return-time">{reservation.Res_HeureRetour}</span>
                <div className="return-description">
                  <span>
                    {brand?.marquenom ?? 'Véhicule'} {car?.modele ?? ''}
                    {' · '}
                    {client ? `${client.Cli_Nom} ${client.Cli_Prenom[0]}.` : 'Client'}
                  </span>
                  <span className={`return-status ${statusClass}`}>
                    {reservation.Res_Statut}
                  </span>
                </div>
                <time className="return-date" dateTime={reservation.Res_Retour}>
                  {shortDateFormatter.format(new Date(`${reservation.Res_Retour}T12:00:00`))}
                </time>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="empty-returns">Aucun retour au planning.</p>
      )}
    </section>
  )
}

function OccupancyCard() {
  return (
    <section className="dashboard-card occupancy-card">
      <h2 className="card-title">Taux d'occupation par catégorie</h2>
      <div className="occupancy-grid">
        {carCountsByType.map(({ name, occupancy }) => (
          <div className="occupancy-item" key={name}>
            <span className="occupancy-name">{name}</span>
            <div
              className="occupancy-track"
              role="progressbar"
              aria-label={`Occupation ${name}`}
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={occupancy}
            >
              <span style={{ width: `${occupancy}%` }} />
            </div>
            <span className="occupancy-value">{occupancy} %</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function Content() {
  return (
    <main className="dashboard-content">
      <section className="summary-grid" aria-label="Résumé de l'activité">
        {summaryCards.map(({ label, value, detail, tone }) => (
          <article className="summary-card" key={label}>
            <span className={`summary-icon tone-${tone}`} aria-hidden="true">
              <span />
            </span>
            <div className="summary-copy">
              <strong>{value}</strong>
              <span>{label}</span>
              <small>{detail}</small>
            </div>
          </article>
        ))}
      </section>

      <div className="dashboard-panels">
        <RevenueChart />
        <ReturnsCard />
      </div>

      <OccupancyCard />
    </main>
  )
}

export default Content