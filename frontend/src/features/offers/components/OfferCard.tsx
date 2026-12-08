import type { Offer } from '../types'

export function OfferCard({ offer }: { offer: Offer }) {
  return (
    <article className="flex h-full items-stretch overflow-hidden rounded-xl border border-dashed border-teal-700 bg-white">
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
        <h3 className="break-words font-semibold">{offer.name}</h3>
        <p className="text-sm text-slate-600">
          Código{' '}
          <code className="rounded bg-stone-100 px-2 py-0.5 font-mono text-base font-semibold tracking-widest text-slate-900">
            {offer.code}
          </code>
        </p>
      </div>
      <div className="grid w-24 shrink-0 place-items-center border-l border-dashed border-teal-700 bg-teal-50 px-2 text-center">
        <p className="text-teal-900">
          <span className="block text-2xl font-bold">{offer.discountPercentage}%</span>
          <span className="text-xs uppercase tracking-wide">descuento</span>
        </p>
      </div>
    </article>
  )
}
