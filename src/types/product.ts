// Endpoint: https://api.escuelajs.co/api/v1/products :contentReference[oaicite:5]{index=5}
export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: {
    id: number
    name: string
    image: string
  }
  images: string[]
}

export interface ProductFormValues {
  id?: number
  title: string
  price: number
  description: string
}

export interface ProductPayload {
  title: string
  price: number
  description: string
  categoryId: number
  images: string[]
}
