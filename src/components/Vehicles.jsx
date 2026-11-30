import { useMemo, useState } from 'react'
import { marques, types, voitures } from '../data/donnees_autoloc.js'

const initialFilters = {
  brand: 'Toutes',
  fuels: ['Diesel', 'Essence'],
  transmission: 'Toutes',
  maxPrice: 600,
  availableOnly: false,
}

const moneyFormatter = new Intl.NumberFormat('fr-MA', {
  maximumFractionDigits: 0,
})

function CarIllustration() {
  return (
    <svg className="car-illustration" viewBox="0 0 260 110" aria-hidden="true">
      <path
        d="M37 69 55 65l20-27c4-5 10-8 17-8h66c8 0 14 3 19 9l21 27 19 4c7 2 11 7 11 14v10H27V82c0-7 3-11 10-13Z"
        fill="currentColor"
      />
      <path d="M86 39h35v25H68l14-20c1-3 2-5 4-5Zm42 0h29c5 0 9 2 12 6l15 19h-56V39Z" fill="#eef2f3" />
      <circle cx="69" cy="91" r="13" fill="#40545c" />
      <circle cx="196" cy="91" r="13" fill="#40545c" />
      <circle cx="69" cy="91" r="5" fill="#cbd4d7" />
      <circle cx="196" cy="91" r="5" fill="#cbd4d7" />
    </svg>
  )
}

function VehicleEditor({ vehicle, onClose, onSave }) {
  const [form, setForm] = useState(
    vehicle ?? {
      marqueid: marques[0].marqueid,
      modele: '',
      annee: new Date().getFullYear(),
      places: 5,
      carburant: 'Diesel',
      boite: 'Manuelle',
      prixJour: 250,
      typeid: types[0].typeid,
    },
  )

  function updateField(event) {
    const { name, value } = event.target
    const numericFields = ['marqueid', 'typeid', 'annee', 'places', 'prixJour']
    setForm((current) => ({
      ...current,
      [name]: numericFields.includes(name) ? Number(value) : value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSave(form)
  }

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        aria-labelledby="vehicle-editor-title"
        aria-modal="true"
        className="vehicle-modal"
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="modal-heading">
          <h2 id="vehicle-editor-title">{vehicle ? 'Modifier le véhicule' : 'Ajouter un véhicule'}</h2>
          <button className="modal-close" onClick={onClose} type="button" aria-label="Fermer">
            ×
          </button>
        </div>
        <form className="vehicle-form" onSubmit={handleSubmit}>
          <label>
            Marque
            <select name="marqueid" onChange={updateField} value={form.marqueid}>
              {marques.map((brand) => (
                <option key={brand.marqueid} value={brand.marqueid}>{brand.marquenom}</option>
              ))}
            </select>
          </label>
          <label>
            Modèle
            <input name="modele" onChange={updateField} required value={form.modele} />
          </label>
          <div className="vehicle-form-row">
            <label>
              Année
              <input min="1990" name="annee" onChange={updateField} required type="number" value={form.annee} />
            </label>
            <label>
              Places
              <input min="1" name="places" onChange={updateField} required type="number" value={form.places} />
            </label>
          </div>
          <div className="vehicle-form-row">
            <label>
              Carburant
              <select name="carburant" onChange={updateField} value={form.carburant}>
                <option>Diesel</option>
                <option>Essence</option>
                <option>Hybride</option>
              </select>
            </label>
            <label>
              Boîte
              <select name="boite" onChange={updateField} value={form.boite}>
                <option>Manuelle</option>
                <option>Automatique</option>
              </select>
            </label>
          </div>
          <label>
            Prix par jour (DH)
            <input min="1" name="prixJour" onChange={updateField} required type="number" value={form.prixJour} />
          </label>
          <div className="vehicle-form-actions">
            <button className="button-secondary" onClick={onClose} type="button">Annuler</button>
            <button className="button-primary" type="submit">Enregistrer</button>
          </div>
        </form>
      </section>
    </div>
  )
}

function VehicleDetails({ vehicle, onClose }) {
  const brand = marques.find((item) => item.marqueid === vehicle.marqueid)
  const type = types.find((item) => item.typeid === vehicle.typeid)

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        aria-labelledby="vehicle-details-title"
        aria-modal="true"
        className="vehicle-modal"
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="modal-heading">
          <h2 id="vehicle-details-title">{brand?.marquenom} {vehicle.modele}</h2>
          <button className="modal-close" onClick={onClose} type="button" aria-label="Fermer">×</button>
        </div>
        <div className="details-illustration"><CarIllustration /></div>
        <dl className="vehicle-details-list">
          <div><dt>Immatriculation</dt><dd>{vehicle.matricule}</dd></div>
          <div><dt>Statut</dt><dd>{vehicle.statut}</dd></div>
          <div><dt>Catégorie</dt><dd>{type?.typenom}</dd></div>
          <div><dt>Année / places</dt><dd>{vehicle.annee} · {vehicle.places}</dd></div>
          <div><dt>Carburant / boîte</dt><dd>{vehicle.carburant} · {vehicle.boite}</dd></div>
          <div><dt>Kilométrage</dt><dd>{moneyFormatter.format(vehicle.kilometrage)} km</dd></div>
          <div><dt>Prix par jour</dt><dd>{moneyFormatter.format(vehicle.prixJour)} DH</dd></div>
        </dl>
      </section>
    </div>
  )
}

function Vehicles() {
  const [cars, setCars] = useState(voitures)
  const [search, setSearch] = useState('')
  const [sortOrder, setSortOrder] = useState('price-asc')
  const [filters, setFilters] = useState(initialFilters)
  const [appliedFilters, setAppliedFilters] = useState(initialFilters)
  const [selectedVehicle, setSelectedVehicle] = useState(null)
  const [editingVehicle, setEditingVehicle] = useState(null)
  const [isAddingVehicle, setIsAddingVehicle] = useState(false)

  const visibleCars = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase('fr')
    const filteredCars = cars.filter((car) => {
      const brand = marques.find((item) => item.marqueid === car.marqueid)?.marquenom ?? ''
      const matchesSearch = `${brand} ${car.modele} ${car.matricule}`
        .toLocaleLowerCase('fr')
        .includes(normalizedSearch)

      return (
        matchesSearch &&
        (appliedFilters.brand === 'Toutes' ||
          brand === appliedFilters.brand) &&
        appliedFilters.fuels.includes(car.carburant) &&
        (appliedFilters.transmission === 'Toutes' ||
          car.boite === appliedFilters.transmission) &&
        car.prixJour <= appliedFilters.maxPrice &&
        (!appliedFilters.availableOnly || car.statut === 'Disponible')
      )
    })

    return filteredCars.sort((a, b) => {
      if (sortOrder === 'price-desc') return b.prixJour - a.prixJour
      if (sortOrder === 'model-asc') return a.modele.localeCompare(b.modele, 'fr')
      if (sortOrder === 'year-desc') return b.annee - a.annee
      return a.prixJour - b.prixJour
    })
  }, [appliedFilters, cars, search, sortOrder])

  function toggleFuel(fuel) {
    setFilters((current) => ({
      ...current,
      fuels: current.fuels.includes(fuel)
        ? current.fuels.filter((item) => item !== fuel)
        : [...current.fuels, fuel],
    }))
  }

  function resetFilters() {
    setFilters(initialFilters)
    setAppliedFilters(initialFilters)
  }

  function saveVehicle(form) {
    if (editingVehicle) {
      setCars((current) =>
        current.map((car) => car.id === editingVehicle.id ? { ...car, ...form } : car),
      )
    } else {
      const id = Math.max(0, ...cars.map((car) => car.id)) + 1
      setCars((current) => [
        ...current,
        {
          ...form,
          id,
          matricule: `NOUVEAU-${id}`,
          kilometrage: 0,
          statut: 'Disponible',
        },
      ])
    }

    setEditingVehicle(null)
    setIsAddingVehicle(false)
  }

  function deleteVehicle(vehicle) {
    if (window.confirm(`Supprimer ${vehicle.modele} de la flotte ?`)) {
      setCars((current) => current.filter((car) => car.id !== vehicle.id))
    }
  }

  return (
    <main className="vehicles-page">
      <div className="vehicles-toolbar">
        <label className="vehicle-search">
          <span aria-hidden="true">⌕</span>
          <input
            aria-label="Rechercher un véhicule"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Rechercher une marque, un modèle..."
            type="search"
            value={search}
          />
        </label>
        <label className="vehicle-sort">
          <span className="sr-only">Trier les véhicules</span>
          <select onChange={(event) => setSortOrder(event.target.value)} value={sortOrder}>
            <option value="price-asc">Trier : Prix croissant</option>
            <option value="price-desc">Trier : Prix décroissant</option>
            <option value="model-asc">Trier : Modèle A à Z</option>
            <option value="year-desc">Trier : Année récente</option>
          </select>
        </label>
        <button className="add-vehicle-button" onClick={() => setIsAddingVehicle(true)} type="button">
          <span aria-hidden="true">＋</span> Ajouter un véhicule
        </button>
      </div>

      <div className="vehicle-inventory">
        <aside className="vehicle-filters">
          <h2>Filtres</h2>
          <label className="filter-field">
            <span>Marque</span>
            <select
              onChange={(event) => setFilters((current) => ({ ...current, brand: event.target.value }))}
              value={filters.brand}
            >
              <option>Toutes</option>
              {marques.map((brand) => (
                <option key={brand.marqueid}>{brand.marquenom}</option>
              ))}
            </select>
          </label>

          <fieldset className="filter-options">
            <legend>Carburant</legend>
            {['Diesel', 'Essence', 'Hybride'].map((fuel) => (
              <label className="filter-choice" key={fuel}>
                <input
                  checked={filters.fuels.includes(fuel)}
                  onChange={() => toggleFuel(fuel)}
                  type="checkbox"
                />
                <span>{fuel}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className="filter-options">
            <legend>Boîte de vitesses</legend>
            {['Toutes', 'Manuelle', 'Automatique'].map((transmission) => (
              <label className="filter-choice" key={transmission}>
                <input
                  checked={filters.transmission === transmission}
                  name="transmission"
                  onChange={() => setFilters((current) => ({ ...current, transmission }))}
                  type="radio"
                />
                <span>{transmission}</span>
              </label>
            ))}
          </fieldset>

          <label className="price-filter">
            <span>Prix par jour</span>
            <input
              max="600"
              min="200"
              onChange={(event) => setFilters((current) => ({
                ...current,
                maxPrice: Number(event.target.value),
              }))}
              type="range"
              value={filters.maxPrice}
            />
            <small>200 DH – {moneyFormatter.format(filters.maxPrice)} DH</small>
          </label>

          <label className="availability-toggle">
            <span>Disponibles seulement</span>
            <input
              checked={filters.availableOnly}
              onChange={(event) => setFilters((current) => ({
                ...current,
                availableOnly: event.target.checked,
              }))}
              type="checkbox"
            />
            <span className="toggle-track" aria-hidden="true" />
          </label>

          <button className="apply-filters-button" onClick={() => setAppliedFilters(filters)} type="button">
            Appliquer
          </button>
          <button className="reset-filters-button" onClick={resetFilters} type="button">
            Réinitialiser
          </button>
        </aside>

        <section className="vehicle-results" aria-label="Liste des véhicules">
          <p aria-live="polite" className="sr-only">
            {visibleCars.length} véhicule(s)
          </p>
          {visibleCars.length ? (
            <div className="vehicle-grid">
              {visibleCars.map((car) => {
                const brand = marques.find((item) => item.marqueid === car.marqueid)
                const statusClass = car.statut === 'Disponible'
                  ? 'available'
                  : car.statut === 'Louée' ? 'rented' : 'maintenance'

                return (
                  <article className="vehicle-card" key={car.id}>
                    <div className="vehicle-photo">
                      <span className={`vehicle-status ${statusClass}`}>{car.statut}</span>
                      <CarIllustration />
                    </div>
                    <div className="vehicle-card-content">
                      <h2>{brand?.marquenom} {car.modele}</h2>
                      <p>{car.annee} · {car.places} places</p>
                      <p>{car.carburant} · {car.boite}</p>
                      <strong className="vehicle-price">
                        {moneyFormatter.format(car.prixJour)} DH <span>/ jour</span>
                      </strong>
                      <div className="vehicle-card-actions">
                        <button className="vehicle-details-button" onClick={() => setSelectedVehicle(car)} type="button">
                          Détails
                        </button>
                        <button
                          aria-label={`Modifier ${car.modele}`}
                          className="vehicle-action-button edit"
                          onClick={() => setEditingVehicle(car)}
                          type="button"
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="m4 16.5-.8 4.3 4.3-.8L20 7.5 16.5 4 4 16.5Z" />
                            <path d="m14.8 5.7 3.5 3.5" />
                          </svg>
                        </button>
                        <button
                          aria-label={`Supprimer ${car.modele}`}
                          className="vehicle-action-button delete"
                          onClick={() => deleteVehicle(car)}
                          type="button"
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M5 7h14M9 7V4h6v3m2 0-.8 13H7.8L7 7m3 3v7m4-7v7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <p className="no-vehicles">Aucun véhicule ne correspond à ces critères.</p>
          )}
        </section>
      </div>

      {isAddingVehicle && (
        <VehicleEditor onClose={() => setIsAddingVehicle(false)} onSave={saveVehicle} />
      )}
      {editingVehicle && (
        <VehicleEditor
          key={editingVehicle.id}
          onClose={() => setEditingVehicle(null)}
          onSave={saveVehicle}
          vehicle={editingVehicle}
        />
      )}
      {selectedVehicle && (
        <VehicleDetails vehicle={selectedVehicle} onClose={() => setSelectedVehicle(null)} />
      )}
    </main>
  )
}

export default Vehicles
