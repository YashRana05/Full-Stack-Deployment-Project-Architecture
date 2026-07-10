import { Link } from 'react-router-dom'
import type { Product } from '../types'

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid" role="list">
      {products.map((p) => (
        <Link className="card" to={`/product/${p.id}`} key={p.id} role="listitem">
          <div className="cardMedia">
            <img className="cardImage" src={p.imageUrl} alt={p.title} loading="lazy" />
          </div>
          <div className="cardBody">
            <div className="cardTop">
              <span className="pill">{p.category}</span>
              {!p.inStock ? <span className="pill pillMuted">Out</span> : null}
            </div>
            <div className="cardTitle">{p.title}</div>
            <div className="cardBottom">
              <span className="price">${p.price.toFixed(2)}</span>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}

