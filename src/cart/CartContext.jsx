import { createContext, useContext, useReducer } from 'react'
import { cartReducer, getCartTotals } from './cart.js'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [])
  const value = {
    items,
    ...getCartTotals(items),
    addItem: (product) => dispatch({ type: 'add', product }),
    adjustQuantity: (productId, delta) => dispatch({ type: 'adjust', productId, delta }),
    setQuantity: (productId, quantity) => dispatch({ type: 'set', productId, quantity }),
    removeItem: (productId) => dispatch({ type: 'remove', productId }),
    checkout: () => dispatch({ type: 'checkout' }),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  return useContext(CartContext)
}
