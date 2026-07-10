import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../state/cart'

export default function CartPage() {
  const navigate = useNavigate()
  const { items, total, removeItem, setQuantity } = useCart()

  const hasItems = items.length > 0

  return (
    <div className="container">
      <div className="pageHeader">
        <div>
          <h1 className="title">Your Cart</h1>
          <p className="subtitle">Fast client-side state with a mock API-backed catalog.</p>
        </div>

        <div>
          {hasItems ? (
            <button className="btn btnPrimary" onClick={() => navigate('/checkout')}>
              Proceed to checkout
            </button>
          ) : null}
        </div>
      </div>

      {!hasItems ? (
        <div className="empty">
          <div className="emptyTitle">Cart is empty</div>
          <Link className="btn btnGhost" to="/">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="cartGrid">
          <div className="cartList">
            {items.map((it) => (
              <div className="cartItem" key={it.product.id}>
                <img className="cartThumb" src={it.product.imageUrl} alt={it.product.title} loading="lazy" />
                <div className="cartBody">
                  <div className="cartTitleRow">
                    <div>
                      <div className="cartTitle">{it.product.title}</div>
                      <div className="cartSub">
                        {it.product.category} · ${it.product.price.toFixed(2)}
                      </div>
                    </div>
                    <button className="iconBtn" onClick={() => removeItem(it.product.id)} aria-label="Remove item">
                      ✕
                    </button>
                  </div>

                  <div className="qtyRow">
                    <label className="qtyLabel">Qty</label>
                    <input
                      className="qtyInput"
                      type="number"
                      min={1}
                      max={99}
                      value={it.quantity}
                      onChange={(e) => {
                        const q = Math.max(1, Math.min(99, Number(e.target.value || 1)))
                        setQuantity(it.product.id, q)
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cartSummary">
            <div className="summaryRow">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summaryFine">Taxes/shipping calculated in real apps.</div>
            <button className="btn btnPrimary w100" onClick={() => navigate('/checkout')}>
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

