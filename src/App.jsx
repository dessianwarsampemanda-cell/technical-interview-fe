import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useCart } from './cart/CartContext.jsx'
import CartDrawer from './cart/CartDrawer.jsx'
import Catalog from './catalog/Catalog.jsx'

export default function App() {
  const { t, i18n } = useTranslation()
  const { addItem, totalQuantity } = useCart()
  const [cartOpen, setCartOpen] = useState(false)
  const [notice, setNotice] = useState(null)
  const language = i18n.resolvedLanguage
  const title = t('store')

  useEffect(() => {
    document.documentElement.lang = language
    document.title = title
  }, [language, title])

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(null), 3000)
    return () => window.clearTimeout(timeout)
  }, [notice])

  function handleAdd(product) {
    addItem(product)
    setNotice((previous) => ({ product, id: (previous?.id ?? 0) + 1 }))
  }

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 pb-8 sm:px-6">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-b-lg bg-neutral-800 px-4 py-5 text-white sm:px-6">
        <h1 className="text-2xl font-bold">{title}</h1>
        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label={t('language')}
            value={language}
            onChange={(event) => i18n.changeLanguage(event.target.value)}
            className="rounded-md border border-neutral-500 bg-neutral-800 px-2 py-2 text-sm"
          >
            <option value="zh-TW" lang="zh-TW">繁體中文</option>
            <option value="en" lang="en">English</option>
          </select>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setCartOpen(true)}
            className="flex items-center gap-2 rounded-md bg-red-700 px-3 py-2 text-sm font-semibold hover:bg-red-800"
          >
            <span aria-hidden="true">🛒</span>
            {t('cart.title')}
            <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold tabular-nums text-red-800">
              {totalQuantity}
            </span>
          </button>
        </div>
      </header>

      <Catalog onAdd={handleAdd} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      <div role="status" className="pointer-events-none fixed right-4 bottom-4 left-4 flex justify-end">
        {notice && (
          <p key={notice.id} className="rounded-md bg-neutral-900 px-4 py-3 text-sm font-medium text-white shadow-lg">
            {t('cart.added', { product: t(notice.product.nameKey) })}
          </p>
        )}
      </div>
    </div>
  )
}
