import { useMemo, useState } from 'react'
import {
  agences,
  clients as initialClients,
  marques,
  options,
  reservations,
  reservations_options,
  voitures,
} from '../data/donnees_autoloc.js'

const prefilledReservation = reservations.find((item) => item.Res_Statut === 'À venir') ?? reservations[0]
const initialForm = {
  clientId: prefilledReservation?.Cli_Id ?? initialClients[0]?.Cli_Id ?? 0,
  vehicleId: prefilledReservation?.Voi_Id ?? voitures[0]?.id ?? 0,
  departureDate: prefilledReservation?.Res_Depart ?? '',
  departureTime: prefilledReservation?.Res_HeureDepart ?? '09:00',
  returnDate: prefilledReservation?.Res_Retour ?? '',
  returnTime: prefilledReservation?.Res_HeureRetour ?? '09:00',
  agencyId: prefilledReservation?.Age_Id ?? agences[0]?.Age_Id ?? 0,
  optionIds: reservations_options
    .filter((item) => item.Res_Id === prefilledReservation?.Res_Id)
    .map((item) => item.Opt_Id),
}

const moneyFormatter = new Intl.NumberFormat('fr-MA', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function formatDate(value) {
  if (!value) return '—'
  return new Intl.DateTimeFormat('fr-FR').format(new Date(`${value}T12:00:00`))
}

function NewClientDialog({ onClose, onSave }) {
  const [form, setForm] = useState({ Cli_Nom: '', Cli_Prenom: '', Cli_CIN: '' })

  function handleSubmit(event) {
    event.preventDefault()
    onSave(form)
  }

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        aria-labelledby="new-client-title"
        aria-modal="true"
        className="vehicle-modal"
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="modal-heading">
          <h2 id="new-client-title">Nouveau client</h2>
          <button className="modal-close" onClick={onClose} type="button" aria-label="Fermer">×</button>
        </div>
        <form className="vehicle-form" onSubmit={handleSubmit}>
          <label>
            Nom
            <input
              onChange={(event) => setForm((current) => ({ ...current, Cli_Nom: event.target.value }))}
              required
              value={form.Cli_Nom}
            />
          </label>
          <label>
            Prénom
            <input
              onChange={(event) => setForm((current) => ({ ...current, Cli_Prenom: event.target.value }))}
              required
              value={form.Cli_Prenom}
            />
          </label>
          <label>
            CIN
            <input
              onChange={(event) => setForm((current) => ({ ...current, Cli_CIN: event.target.value }))}
              required
              value={form.Cli_CIN}
            />
          </label>
          <div className="vehicle-form-actions">
            <button className="button-secondary" onClick={onClose} type="button">Annuler</button>
            <button className="button-primary" type="submit">Ajouter le client</button>
          </div>
        </form>
      </section>
    </div>
  )
}

function Reservations() {
  const [clientList, setClientList] = useState(initialClients)
  const [form, setForm] = useState(initialForm)
  const [isAddingClient, setIsAddingClient] = useState(false)
  const [confirmation, setConfirmation] = useState('')

  const selectedClient = clientList.find((client) => client.Cli_Id === Number(form.clientId))
  const selectedVehicle = voitures.find((vehicle) => vehicle.id === Number(form.vehicleId))
  const brand = marques.find((item) => item.marqueid === selectedVehicle?.marqueid)
  const rentalDays = useMemo(() => {
    if (!form.departureDate || !form.returnDate) return 0
    const start = new Date(`${form.departureDate}T00:00:00`)
    const end = new Date(`${form.returnDate}T00:00:00`)
    return Math.max(0, Math.round((end - start) / 86400000))
  }, [form.departureDate, form.returnDate])

  const selectedOptions = options.filter((option) => form.optionIds.includes(option.Opt_Id))
  const rentalPrice = (selectedVehicle?.prixJour ?? 0) * rentalDays
  const optionsPrice = selectedOptions.reduce((sum, option) => sum + option.Opt_PrixJour, 0) * rentalDays
  const discountRate = selectedClient?.Cli_Fidelite ?? 0
  const discount = (rentalPrice + optionsPrice) * discountRate / 100
  const total = rentalPrice + optionsPrice - discount
  const deposit = prefilledReservation?.Res_Caution ?? 3000

  const hasConflict = Boolean(
    selectedVehicle &&
    form.departureDate &&
    form.returnDate &&
    reservations.some((reservation) =>
      reservation.Res_Id !== prefilledReservation?.Res_Id &&
      reservation.Voi_Id === selectedVehicle.id &&
      reservation.Res_Statut !== 'Annulée' &&
      form.departureDate < reservation.Res_Retour &&
      form.returnDate > reservation.Res_Depart,
    ),
  )

  function updateField(event) {
    const { name, value } = event.target
    setConfirmation('')
    setForm((current) => ({ ...current, [name]: name.endsWith('Id') ? Number(value) : value }))
  }

  function toggleOption(optionId) {
    setConfirmation('')
    setForm((current) => ({
      ...current,
      optionIds: current.optionIds.includes(optionId)
        ? current.optionIds.filter((id) => id !== optionId)
        : [...current.optionIds, optionId],
    }))
  }

  function addClient(client) {
    const clientId = Math.max(0, ...clientList.map((item) => item.Cli_Id)) + 1
    setClientList((current) => [...current, { ...client, Cli_Id: clientId, Cli_Fidelite: 0 }])
    setForm((current) => ({ ...current, clientId }))
    setIsAddingClient(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (rentalDays < 1 || hasConflict) return
    setConfirmation(`Réservation confirmée pour ${selectedClient?.Cli_Prenom} ${selectedClient?.Cli_Nom}.`)
  }

  function resetForm() {
    setForm(initialForm)
    setConfirmation('')
  }

  return (
    <main className="reservation-page">
      <form className="reservation-layout" onSubmit={handleSubmit}>
        <div className="reservation-form-card">
          <section className="reservation-step">
            <h2><span>1.</span> Client</h2>
            <div className="client-row">
              <label className="reservation-field">
                <span>Client *</span>
                <select name="clientId" onChange={updateField} required value={form.clientId}>
                  {clientList.map((client) => (
                    <option key={client.Cli_Id} value={client.Cli_Id}>
                      {client.Cli_Nom} {client.Cli_Prenom} (CIN {client.Cli_CIN})
                    </option>
                  ))}
                </select>
              </label>
              <button className="new-client-button" onClick={() => setIsAddingClient(true)} type="button">
                + Nouveau client
              </button>
            </div>
          </section>

          <section className="reservation-step">
            <h2><span>2.</span> Véhicule</h2>
            <label className="reservation-field">
              <span>Véhicule *</span>
              <select name="vehicleId" onChange={updateField} required value={form.vehicleId}>
                {voitures.map((vehicle) => {
                  const vehicleBrand = marques.find((item) => item.marqueid === vehicle.marqueid)
                  return (
                    <option key={vehicle.id} value={vehicle.id}>
                      {vehicleBrand?.marquenom} {vehicle.modele} {vehicle.annee} · {vehicle.carburant} · {vehicle.prixJour} DH / jour
                    </option>
                  )
                })}
              </select>
            </label>
          </section>

          <section className="reservation-step">
            <h2><span>3.</span> Période de location</h2>
            <div className="date-fields">
              <label className="reservation-field">
                <span>Date de départ *</span>
                <input name="departureDate" onChange={updateField} required type="date" value={form.departureDate} />
              </label>
              <label className="reservation-field time-field">
                <span>Heure</span>
                <input name="departureTime" onChange={updateField} required type="time" value={form.departureTime} />
              </label>
              <label className="reservation-field">
                <span>Date de retour *</span>
                <input name="returnDate" onChange={updateField} required type="date" value={form.returnDate} />
              </label>
              <label className="reservation-field time-field">
                <span>Heure</span>
                <input name="returnTime" onChange={updateField} required type="time" value={form.returnTime} />
              </label>
            </div>
            <p className={`availability-message${rentalDays < 1 || hasConflict ? ' is-unavailable' : ''}`}>
              <span aria-hidden="true">{rentalDays >= 1 && !hasConflict ? '✓' : '!'}</span>
              {rentalDays < 1
                ? 'La date de retour doit être après le départ.'
                : hasConflict
                  ? 'Ce véhicule est déjà réservé sur cette période.'
                  : `Véhicule disponible sur cette période (${rentalDays} jours).`}
            </p>
            <label className="reservation-field agency-field">
              <span>Lieu de prise en charge *</span>
              <select name="agencyId" onChange={updateField} required value={form.agencyId}>
                {agences.map((agency) => (
                  <option key={agency.Age_Id} value={agency.Age_Id}>{agency.Age_Nom}</option>
                ))}
              </select>
            </label>
          </section>

          <section className="reservation-step options-step">
            <h2><span>4.</span> Options</h2>
            <div className="reservation-options">
              {options.map((option) => (
                <label className="reservation-option" key={option.Opt_Id}>
                  <span className="option-name">
                    <input
                      checked={form.optionIds.includes(option.Opt_Id)}
                      onChange={() => toggleOption(option.Opt_Id)}
                      type="checkbox"
                    />
                    {option.Opt_Nom}
                  </span>
                  <small>+ {option.Opt_PrixJour} DH / jour</small>
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="reservation-summary">
          <h2>Récapitulatif</h2>
          <div className="summary-vehicle">
            <div className="summary-car-image">
              <svg viewBox="0 0 260 110" aria-hidden="true">
                <path d="M37 69 55 65l20-27c4-5 10-8 17-8h66c8 0 14 3 19 9l21 27 19 4c7 2 11 7 11 14v10H27V82c0-7 3-11 10-13Z" fill="currentColor" />
                <path d="M86 39h35v25H68l14-20c1-3 2-5 4-5Zm42 0h29c5 0 9 2 12 6l15 19h-56V39Z" fill="#eef2f3" />
                <circle cx="69" cy="91" r="13" fill="#40545c" />
                <circle cx="196" cy="91" r="13" fill="#40545c" />
              </svg>
            </div>
            <strong>{brand?.marquenom} {selectedVehicle?.modele} {selectedVehicle?.annee}</strong>
            <small>Du {formatDate(form.departureDate)} au {formatDate(form.returnDate)}</small>
          </div>

          <dl className="reservation-totals">
            <div><dt>Prix par jour</dt><dd>{moneyFormatter.format(selectedVehicle?.prixJour ?? 0)} DH</dd></div>
            <div><dt>Durée</dt><dd>{rentalDays} jours</dd></div>
            <div><dt>Location</dt><dd>{moneyFormatter.format(rentalPrice)} DH</dd></div>
            <div><dt>Options</dt><dd>+ {moneyFormatter.format(optionsPrice)} DH</dd></div>
            {discountRate > 0 && (
              <div><dt>Remise fidélité ({discountRate} %)</dt><dd>- {moneyFormatter.format(discount)} DH</dd></div>
            )}
          </dl>

          <div className="reservation-total">
            <strong>Total TTC</strong>
            <strong>{moneyFormatter.format(total)} DH</strong>
          </div>
          <p className="deposit-note">Caution à verser : {moneyFormatter.format(deposit)} DH</p>
          {confirmation && <p className="reservation-confirmation" role="status">{confirmation}</p>}
          <button className="confirm-reservation-button" disabled={rentalDays < 1 || hasConflict} type="submit">
            Confirmer la réservation
          </button>
          <button className="cancel-reservation-button" onClick={resetForm} type="button">
            Annuler
          </button>
        </aside>
      </form>

      {isAddingClient && (
        <NewClientDialog onClose={() => setIsAddingClient(false)} onSave={addClient} />
      )}
    </main>
  )
}

export default Reservations
