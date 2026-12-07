import { useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatPrice } from '../catalog/products.js'
import { useCart } from './CartContext.jsx'
import CartItem from './CartItem.jsx'

const primaryButton = 'rounded-md bg-red-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-50'
const secondaryButton = 'rounded-md border border-neutral-300 px-4 py-2.5 text-sm font-semibold hover:bg-neutral-100'

export default function CartDrawer({ open, onClose }) {
  const { t, i18n } = useTranslation()
  const { items, totalQuantity, totalPrice, removeItem, checkout } = useCart()
  const [confirmation, setConfirmation] = useState(null)
  const drawerRef = useRef(null)
  const dialogRef = useRef(null)
  const closeDrawerButton = useRef(null)
  const successButton = useRef(null)
  const mode = confirmation?.type
  const dialogOpen = Boolean(confirmation)
  const total = formatPrice(totalPrice, i18n.resolvedLanguage)

  useLayoutEffect(() => {
    const drawer = drawerRef.current
    const dialog = dialogRef.current

    if (open && !drawer.open) drawer.showModal()
    if (open && dialogOpen && !dialog.open) dialog.showModal()

    if ((!open || !dialogOpen) && dialog.open) {
      dialog.close()
      if (open && !drawer.contains(document.activeElement)) closeDrawerButton.current.focus()
    }

    if (!open && drawer.open) drawer.close()
  }, [open, dialogOpen])

  useLayoutEffect(() => {
    if (mode === 'success') successButton.current.focus()
  }, [mode])

  function closeConfirmation() {
    if (mode === 'success') onClose()
    setConfirmation(null)
  }

  function closeDrawer() {
    setConfirmation(null)
    onClose()
  }

  function confirm() {
    if (mode === 'remove') {
      removeItem(confirmation.product.id)
      setConfirmation(null)
    } else if (mode === 'checkout') {
      checkout()
      setConfirmation({ type: 'success' })
    }
  }

  let confirmationTitle
  let confirmationMessage
  let confirmLabel

  switch (mode) {
    case 'remove':
      confirmationTitle = t('cart.removeTitle')
      confirmationMessage = t('cart.removeMessage', { product: t(confirmation.product.nameKey) })
      confirmLabel = t('cart.remove')
      break
    case 'checkout':
      confirmationTitle = t('cart.checkoutTitle')
      confirmationMessage = t('cart.checkoutMessage', { count: totalQuantity, total })
      confirmLabel = t('actions.confirmCheckout')
      break
    case 'success':
      confirmationTitle = t('cart.successTitle')
      confirmationMessage = t('cart.successMessage')
      break
  }

  return (
    <dialog
      ref={drawerRef}
      aria-labelledby="cart-title"
      onCancel={(event) => {
        event.preventDefault()
        closeDrawer()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDrawer()
      }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md bg-white shadow-xl backdrop:bg-black/40"
    >
      <div className="flex min-h-full flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4 border-b border-neutral-200 pb-3">
          <h2 id="cart-title" className="text-xl font-bold">{t('cart.title')}</h2>
          <button
            ref={closeDrawerButton}
            type="button"
            aria-label={t('actions.close')}
            onClick={closeDrawer}
            className="size-10 rounded-md text-2xl text-neutral-700 hover:bg-neutral-100"
          >
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <p className="py-10 text-center text-neutral-600">{t('cart.empty')}</p>
        ) : (
          <ul>
            {items.map((item) => (
              <CartItem
                key={item.product.id}
                item={item}
                onRemove={(product) => setConfirmation({ type: 'remove', product })}
              />
            ))}
          </ul>
        )}

        <div className="mt-auto pt-5">
          <p className="text-sm text-neutral-600">{t('cart.totalQuantity', { count: totalQuantity })}</p>
          <p className="mt-1 flex flex-wrap items-baseline justify-between gap-2 text-lg font-bold">
            <span>{t('cart.totalPrice')}</span>
            <span className="tabular-nums">{total}</span>
          </p>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => setConfirmation({ type: 'checkout' })}
            className={`mt-4 w-full ${primaryButton}`}
          >
            {t('cart.checkout')}
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="confirmation-title"
        aria-describedby="confirmation-message"
        onCancel={(event) => {
          event.preventDefault()
          event.stopPropagation()
          closeConfirmation()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeConfirmation()
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg bg-white shadow-xl backdrop:bg-black/50"
      >
        <div className="p-5 sm:p-6">
          <h2 id="confirmation-title" className="text-xl font-bold">{confirmationTitle}</h2>
          <p id="confirmation-message" className="mt-2 text-neutral-700">{confirmationMessage}</p>
          <div className="mt-6 flex flex-wrap justify-end gap-2">
            {mode === 'success' ? (
              <button ref={successButton} type="button" onClick={closeConfirmation} className={primaryButton}>
                {t('actions.close')}
              </button>
            ) : (
              <>
                <button type="button" onClick={closeConfirmation} className={secondaryButton}>
                  {t('actions.cancel')}
                </button>
                <button type="button" onClick={confirm} className={primaryButton}>
                  {confirmLabel}
                </button>
              </>
            )}
          </div>
        </div>
      </dialog>
    </dialog>
  )
}
