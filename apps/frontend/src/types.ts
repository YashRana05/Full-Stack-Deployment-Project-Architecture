export type Product = {
  id: number
  title: string
  description: string
  category: string
  price: number
  imageUrl: string
  inStock: boolean
}

export type ProductListResponse = {
  items: Product[]
  total: number
  page: number
  pageSize: number
}

