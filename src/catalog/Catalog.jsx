import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatPrice, products } from './products.js'

export default function Catalog({ onAdd }) {
  const { t, i18n } = useTranslation()
  const [query, setQuery] = useState('')
  const keyword = query.trim().toLowerCase()
  const matches = products.filter(({ nameKey }) =>
    ['zh-TW', 'en'].some((language) =>
      t(nameKey, { lng: language }).toLowerCase().includes(keyword),
    ),
  )

  return (
    <main>
      <div className="mb-6 max-w-md">
        <label htmlFor="product-search" className="mb-2 block text-sm font-semibold">
          {t('search.label')}
        </label>
        <input
          id="product-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t('search.placeholder')}
          className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2.5"
        />
      </div>

      {matches.length === 0 ? (
        <p role="status" className="rounded-lg border border-neutral-200 bg-white p-6 text-neutral-600">
          {t('search.empty')}
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {matches.map((product) => (
            <li key={product.id} className="flex flex-col rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
              <div aria-hidden="true" className="mb-3 grid h-40 place-items-center rounded-md bg-neutral-100 text-sm text-neutral-500">
                {t('image')}
              </div>
              <h2 className="font-semibold">{t(product.nameKey)}</h2>
              <p className="mt-1 mb-4 text-lg font-bold text-red-700">
                {formatPrice(product.price, i18n.resolvedLanguage)}
              </p>
              <button
                type="button"
                onClick={() => onAdd(product)}
                className="mt-auto rounded-md bg-green-700 px-3 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
              >
                {t('cart.add')}
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
