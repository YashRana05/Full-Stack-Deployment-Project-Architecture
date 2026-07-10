import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Product } from '../types'
import { fetchProductById } from '../services/api'
import { useCart } from '../state/cart'

export default function ProductPage() {
  const { id } = useParams()
  const productId = useMemo(() => (id ? Number(id) : NaN), [id])

  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const { addItem } = useCart()

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError(null)

    if (!Number.isFinite(productId)) {
      setError('Invalid product id')
      setLoading(false)
      return
    }

    fetchProductById(productId)
      .then((p) => {
        if (!alive) return
        setProduct(p)
      })
      .catch((e: unknown) => {
        if (!alive) return
        setError(e instanceof Error ? e.message : 'Failed to load product')
      })
      .finally(() => {
        if (!alive) return
        setLoading(false)
      })

    return () => {
      alive = false
    }
  }, [productId])

  if (loading) {
    return (
      <div className="container">
        <div className="productHeroSkeleton" aria-busy="true" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="container">
        <div className="alert alertError">{error}</div>
        <Link className="link" to="/">
          Back to catalog
        </Link>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container">
        <div className="alert alertError">Product not found</div>
        <Link className="link" to="/">
          Back to catalog
        </Link>
      </div>
    )
  }

  return (
    <div className="container">
      <Link className="link" to="/">
        ← Catalog
      </Link>

      <div className="productHero">
        <div className="productMedia" aria-hidden="true">
          <img className="productImage" src={product.imageUrl} alt={product.title} loading="lazy" />
        </div>

        <div className="productInfo">
          <h1 className="title">{product.title}</h1>
          <div className="metaRow">
            <span className="pill">{product.category}</span>
            <span className="price">${product.price.toFixed(2)}</span>
          </div>
          <p className="description">{product.description}</p>

          <div className="stockRow">
            <span className="stock">{product.inStock ? 'In stock' : 'Out of stock'}</span>
          </div>

          <button
            className="btn btnPrimary"
            disabled={!product.inStock}
            onClick={() => addItem(product)}
          >
            Add to cart
          </button>

          <div className="finePrint">Demo checkout only (no payments).</div>
        </div>
      </div>
    </div>
  )
}

