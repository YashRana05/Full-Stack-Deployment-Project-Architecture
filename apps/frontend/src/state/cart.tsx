import { createContext, useContext, useMemo, useReducer } from 'react'
import type { Product } from '../types'

type CartItem = {
  product: Product
  quantity: number
}

type CartState = {
  items: CartItem[]
}

type CartAction =
  | { type: 'ADD'; product: Product }
  | { type: 'REMOVE'; productId: number }
  | { type: 'SET_QTY'; productId: number; quantity: number }
  | { type: 'CLEAR' }

const CartContext = createContext<{
  items: CartItem[]
  total: number
  addItem: (product: Product) => void
  removeItem: (productId: number) => void
  setQuantity: (productId: number, quantity: number) => void
  clearCart: () => void
} | null>(null)

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find((x) => x.product.id === action.product.id)
      if (existing) {
        return {
          items: state.items.map((x) =>
            x.product.id === action.product.id ? { ...x, quantity: Math.min(99, x.quantity + 1) } : x
          )
        }
      }
      return { items: [...state.items, { product: action.product, quantity: 1 }] }
    }
    case 'REMOVE': {
      return { items: state.items.filter((x) => x.product.id !== action.productId) }
    }
    case 'SET_QTY': {
      return {
        items: state.items.map((x) =>
          x.product.id === action.productId ? { ...x, quantity: action.quantity } : x
        )
      }
    }
    case 'CLEAR': {
      return { items: [] }
    }
    default:
      return state
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] })

  const total = useMemo(
    () => state.items.reduce((sum, it) => sum + it.product.price * it.quantity, 0),
    [state.items]
  )

  const value = useMemo(
    () => ({
      items: state.items,
      total,
      addItem: (product: Product) => dispatch({ type: 'ADD', product }),
      removeItem: (productId: number) => dispatch({ type: 'REMOVE', productId }),
      setQuantity: (productId: number, quantity: number) =>
        dispatch({ type: 'SET_QTY', productId, quantity }),
      clearCart: () => dispatch({ type: 'CLEAR' })
    }),
    [state.items, total]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

