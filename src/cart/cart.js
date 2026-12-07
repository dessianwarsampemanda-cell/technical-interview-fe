export function getCartTotals(items) {
  return items.reduce(
    (totals, { product, quantity }) => ({
      totalQuantity: totals.totalQuantity + quantity,
      totalPrice: totals.totalPrice + product.price * quantity,
    }),
    { totalQuantity: 0, totalPrice: 0 },
  )
}

function setQuantity(items, product, quantity) {
  if (!Number.isSafeInteger(quantity) || quantity < 1) return items

  const existing = items.some((item) => item.product.id === product.id)
  const nextItems = existing
    ? items.map((item) => item.product.id === product.id ? { ...item, quantity } : item)
    : [...items, { product, quantity }]

  return Number.isSafeInteger(getCartTotals(nextItems).totalPrice) ? nextItems : items
}

export function cartReducer(items, action) {
  switch (action.type) {
    case 'add': {
      const existing = items.find(({ product }) => product.id === action.product.id)
      return setQuantity(items, action.product, (existing?.quantity ?? 0) + 1)
    }
    case 'adjust':
    case 'set': {
      const item = items.find(({ product }) => product.id === action.productId)
      if (!item) return items
      const quantity = action.type === 'set' ? action.quantity : item.quantity + action.delta
      return setQuantity(items, item.product, quantity)
    }
    case 'remove':
      return items.filter(({ product }) => product.id !== action.productId)
    case 'checkout':
      return []
    default:
      return items
  }
}
