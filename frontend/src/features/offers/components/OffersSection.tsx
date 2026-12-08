import { useEffect, useState } from 'react'
import { Spinner } from '../../../components/atoms/Spinner'
import { getOffers } from '../services/offers.service'
import type { Offer } from '../types'
import { OfferCard } from './OfferCard'

export function OffersSection() {
  const [offers, setOffers] = useState<Offer[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    let ignoreResult = false

    async function loadOffers() {
      try {
        const data = await getOffers()

        if (!ignoreResult) {
          setOffers(data)
        }
      } catch {
        if (!ignoreResult) {
          setHasError(true)
        }
      } finally {
        if (!ignoreResult) {
          setIsLoading(false)
        }
      }
    }

    void loadOffers()
    return () => {
      ignoreResult = true
    }
  }, [])

  return (
    <section aria-labelledby="offers-title" className="mt-12 border-t border-stone-200 pt-8">
      <h2 id="offers-title" className="mb-5 text-2xl font-bold tracking-tight">Cupones disponibles</h2>

      {isLoading && <Spinner label="Cargando cupones…" />}
      {!isLoading && hasError && (
        <p role="alert" className="text-red-700">No se pudieron cargar los cupones.</p>
      )}
      {!isLoading && !hasError && (
        offers.length > 0
          ? (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {offers.map((offer) => (
                <li key={offer.id} className="min-w-0">
                  <OfferCard offer={offer} />
                </li>
              ))}
            </ul>
          )
          : <p role="status" className="text-slate-600">No hay cupones disponibles</p>
      )}
    </section>
  )
}
