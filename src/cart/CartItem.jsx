import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatPrice } from '../catalog/products.js'
import { useCart } from './CartContext.jsx'

const quantityButton = 'size-9 rounded-md bg-neutral-100 text-lg font-semibold hover:bg-neutral-200'

export default function CartItem({ item, onRemove }) {
  const { t, i18n } = useTranslation()
  const { adjustQuantity, setQuantity } = useCart()
  const { product, quantity } = item
  const [draft, setDraft] = useState(null)
  const name = t(product.nameKey)

  function commitQuantity() {
    if (draft === null) return
    const value = draft.trim()
    setDraft(null)
    if (!/^\d+$/.test(value)) return

    const quantity = Number(value)
    if (quantity === 0) onRemove(product)
    else setQuantity(product.id, quantity)
  }

  function decreaseQuantity() {
    if (quantity === 1) onRemove(product)
    else adjustQuantity(product.id, -1)
  }

  return (
    <li className="flex items-start gap-3 border-b border-neutral-200 py-4">
      <div aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded bg-neutral-100 text-xs text-neutral-500">
        {t('image')}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold">{name}</h3>
        <p className="mt-0.5 text-sm font-semibold text-red-700">
          {formatPrice(product.price, i18n.resolvedLanguage)}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-label={t('cart.decrease', { product: name })}
            className={quantityButton}
            onClick={decreaseQuantity}
          >
            −
          </button>
          <input
            type="text"
            inputMode="numeric"
            aria-label={t('cart.quantity', { product: name })}
            value={draft ?? quantity}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={commitQuantity}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
                event.preventDefault()
                commitQuantity()
              }
              if (event.key === 'Escape' && draft !== null) {
                event.preventDefault()
                setDraft(null)
              }
            }}
            className="h-9 w-16 rounded-md border border-neutral-300 px-1 text-center text-sm tabular-nums"
          />
          <button
            type="button"
            aria-label={t('cart.increase', { product: name })}
            className={quantityButton}
            onClick={() => adjustQuantity(product.id, 1)}
          >
            +
          </button>
          <button
            type="button"
            aria-label={t('cart.removeItem', { product: name })}
            onClick={() => onRemove(product)}
            className="rounded px-2 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
          >
            {t('cart.remove')}
          </button>
        </div>
      </div>
    </li>
  )
}
