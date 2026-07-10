import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductGrid from '../ui/ProductGrid'
import type { Product } from '../types'

import { fetchProducts } from '../services/api'

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') ?? ''
  const category = searchParams.get('category') ?? 'all'

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const pageSize = 12
  const page = 1

  const categories = useMemo(() => ['all', 'Electronics', 'Home', 'Fitness', 'Books'], [])

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError(null)

    fetchProducts({ q, category, page, pageSize })
      .then((res) => {
        if (!alive) return
        setProducts(res.items)
      })
      .catch((e: unknown) => {
        if (!alive) return
        setError(e instanceof Error ? e.message : 'Failed to load products')
      })
      .finally(() => {
        if (!alive) return
        setLoading(false)
      })

    return () => {
      alive = false
    }
  }, [q, category])

  return (
    <div className="container">
      <div className="pageHeader">
        <div>
          <h1 className="title">Product Catalog</h1>
          <p className="subtitle">Browse a fast, modular e-commerce-style catalog (demo data).</p>
        </div>

        <div className="filters">
          <input
            className="input"
            placeholder="Search products..."
            value={q}
            onChange={(e) => {
              const next = new URLSearchParams(searchParams)
              if (e.target.value) next.set('q', e.target.value)
              else next.delete('q')
              setSearchParams(next)
            }}
          />
          <select
            className="select"
            value={category}
            onChange={(e) => {
              const next = new URLSearchParams(searchParams)
              next.set('category', e.target.value)
              setSearchParams(next)
            }}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === 'all' ? 'All Categories' : c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error ? <div className="alert alertError">{error}</div> : null}

      {loading ? (
        <div className="gridSkeleton" aria-busy="true" />
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  )
}

