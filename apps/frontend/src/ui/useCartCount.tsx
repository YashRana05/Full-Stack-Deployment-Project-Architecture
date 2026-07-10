import { useMemo } from 'react'
import { useCart } from '../state/cart'

export function useCartCount() {
  const { items } = useCart()
  const count = useMemo(() => items.reduce((sum, it) => sum + it.quantity, 0), [items])
  return { count }
}

