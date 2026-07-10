import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000

const CATEGORIES = ['Electronics', 'Home', 'Fitness', 'Books']

// Deterministic pseudo-catalog (no external DB)
function makeProducts() {
  const seed = 1337
  const rand = (n) => {
    // simple LCG
    let x = (seed * 9301 + 49297) % 233280
    return (x / 233280) * n
  }

  const images = [
    'https://images.unsplash.com/photo-1512499767150-9b3b8e7d2b5b?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1557825835-70d47d7f1f1e?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=900&q=80'
  ]

  const titles = [
    'Aurora Wireless Headphones',
    'Nimbus Smart Lamp',
    'Atlas Dumbbell Set',
    'Prism Mechanical Keyboard',
    'Terra Ceramic Cookware',
    'Vela Reading Light',
    'Pulse Fitness Band',
    'Sable Espresso Maker',
    'Nova Desk Organizer',
    'Kite Running Shoes',
    'Summit Protein Shaker',
    'Cove Yoga Mat'
  ]

  const products = []
  for (let i = 1; i <= 42; i++) {
    const category = CATEGORIES[(i - 1) % CATEGORIES.length]
    const t = titles[(i - 1) % titles.length]
    const price = 12.99 + ((i * 17) % 90) + (i % 3 === 0 ? 4.5 : 0)
    const inStock = i % 7 !== 0

    const description =
      'A premium demo item for the capstone catalog. Clean UI, fast routing, and production-ready deployment.'

    products.push({
      id: i,
      title: t + (i % 2 === 0 ? ' (Edition)' : ''),
      description,
      category,
      price: Number(price.toFixed(2)),
      imageUrl: images[(i - 1) % images.length],
      inStock
    })
  }

  return products
}

const PRODUCTS = makeProducts()

function filterProducts({ q, category }) {
  const query = (q || '').trim().toLowerCase()
  return PRODUCTS.filter((p) => {
    const matchesQ =
      !query || p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)
    const matchesCat = !category || category === 'all' || p.category === category
    return matchesQ && matchesCat
  })
}

app.get('/api/products', (req, res) => {
  const q = req.query.q ? String(req.query.q) : ''
  const category = req.query.category ? String(req.query.category) : 'all'
  const page = req.query.page ? Number(req.query.page) : 1
  const pageSize = req.query.pageSize ? Number(req.query.pageSize) : 12

  const filtered = filterProducts({ q, category })
  const total = filtered.length

  const safePage = Math.max(1, page)
  const safePageSize = Math.max(1, Math.min(60, pageSize))
  const start = (safePage - 1) * safePageSize
  const end = start + safePageSize

  const items = filtered.slice(start, end)

  res.json({ items, total, page: safePage, pageSize: safePageSize })
})

app.get('/api/products/:id', (req, res) => {
  const id = Number(req.params.id)
  const product = PRODUCTS.find((p) => p.id === id)
  if (!product) return res.status(404).json({ message: 'Product not found' })
  res.json(product)
})

app.get('/api/health', (req, res) => {
  res.json({ ok: true })
})

app.listen(PORT, () => {
  console.log(`Capstone API listening on http://localhost:${PORT}`)
})

