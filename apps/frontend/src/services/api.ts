import type { Product, ProductListResponse } from '../types'

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:4000'


export async function fetchProducts(params: {
  q?: string
  category?: string
  page?: number
  pageSize?: number
}): Promise<ProductListResponse> {
  const url = new URL('/api/products', API_BASE)
  if (params.q) url.searchParams.set('q', params.q)
  if (params.category && params.category !== 'all') url.searchParams.set('category', params.category)
  url.searchParams.set('page', String(params.page ?? 1))
  url.searchParams.set('pageSize', String(params.pageSize ?? 12))

  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching products`)
  return res.json()
}

export async function fetchProductById(id: number): Promise<Product> {
  const url = new URL(`/api/products/${id}`, API_BASE)
  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching product`)
  return res.json()
}

