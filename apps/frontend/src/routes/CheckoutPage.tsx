import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../state/cart'

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { items, total, clearCart } = useCart()

  const [placing, setPlacing] = useState(false)
  const [orderId, setOrderId] = useState<string | null>(null)

  const canCheckout = items.length > 0 && total > 0

  const shipping = useMemo(() => (total > 60 ? 0 : 5.99), [total])
  const grandTotal = useMemo(() => total + shipping, [total, shipping])

  useEffect(() => {
    if (!canCheckout) navigate('/cart', { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="container">
      <div className="pageHeader">
        <div>
          <h1 className="title">Checkout</h1>
          <p className="subtitle">Mock checkout to demonstrate full-stack deployment.</p>
        </div>
        <div>
          <Link className="link" to="/cart">
            ← Back to cart
          </Link>
        </div>
      </div>

      {!orderId ? (
        <div className="checkoutCard">
          <div className="summaryRow">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="summaryRow">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="summaryRow summaryTotal">
            <span>Total</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>

          <button
            className="btn btnPrimary w100"
            disabled={!canCheckout || placing}
            onClick={async () => {
              setPlacing(true)
              await new Promise((r) => setTimeout(r, 900))
              const id = `ORD-${Math.floor(100000 + Math.random() * 900000)}`
              setOrderId(id)
              clearCart()
              setPlacing(false)
            }}
          >
            {placing ? 'Placing order...' : 'Place order (demo)'}
          </button>

          <div className="finePrint">This is a UI demo; no payment processing.</div>
        </div>
      ) : (
        <div className="success">
          <div className="successTitle">Order placed 🎉</div>
          <div className="successSub">Your order id: <span className="mono">{orderId}</span></div>
          <button className="btn btnPrimary" onClick={() => navigate('/')}>Continue shopping</button>
        </div>
      )}
    </div>
  )
}

