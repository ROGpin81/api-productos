import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import type { Product, ProductFormValues, ProductPayload } from '../types/product'
import Swal from 'sweetalert2'

const PRODUCTS_ENDPOINT = '/products'

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  // Cargar productos al inicio
  useEffect(() => {
    fetchProducts()
  }, [])

  async function fetchProducts() {
    try {
      setLoading(true)
      setError(null)
      const response = await api.get<Product[]>(PRODUCTS_ENDPOINT)
      setProducts(response.data)
    } catch (err) {
      console.error(err)
      setError('Error al cargar productos')
      Swal.fire('Error', 'No fue posible cargar los productos', 'error')
    } finally {
      setLoading(false)
    }
  }

  // Convertir valores del formulario a payload para la API
  function buildPayload(values: ProductFormValues): ProductPayload {
    return {
      title: values.title,
      price: Number(values.price),
      description: values.description,
      categoryId: 1,
      images: ['https://placehold.co/400x400?text=Producto'],
    }
  }

  async function createProduct(values: ProductFormValues) {
    try {
      setLoading(true)
      setError(null)

      const payload = buildPayload(values)
      const response = await api.post<Product>(PRODUCTS_ENDPOINT, payload)

      setProducts(prev => [...prev, response.data])

      Swal.fire('Creado', 'El producto se creó correctamente', 'success')
    } catch (err) {
      console.error(err)
      setError('Error al crear producto')
      Swal.fire('Error', 'No fue posible crear el producto', 'error')
    } finally {
      setLoading(false)
    }
  }

  async function updateProduct(values: ProductFormValues) {
    if (!values.id) return

    try {
      setLoading(true)
      setError(null)

      const payload = buildPayload(values)
      const response = await api.put<Product>(
        `${PRODUCTS_ENDPOINT}/${values.id}`,
        payload,
      )

      setProducts(prev =>
        prev.map(p => (p.id === values.id ? response.data : p)),
      )

      Swal.fire('Actualizado', 'El producto se actualizó correctamente', 'success')
    } catch (err) {
      console.error(err)
      setError('Error al actualizar producto')
      Swal.fire('Error', 'No fue posible actualizar el producto', 'error')
    } finally {
      setLoading(false)
    }
  }

  async function deleteProduct(id: number) {
    try {
      const result = await Swal.fire({
        title: '¿Eliminar producto?',
        text: 'Esta acción no se puede deshacer',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar',
      })

      if (!result.isConfirmed) return

      setLoading(true)
      setError(null)

      await api.delete(`${PRODUCTS_ENDPOINT}/${id}`)

      setProducts(prev => prev.filter(p => p.id !== id))
      Swal.fire('Eliminado', 'El producto se eliminó correctamente', 'success')
    } catch (err) {
      console.error(err)
      setError('Error al eliminar producto')
      Swal.fire('Error', 'No fue posible eliminar el producto', 'error')
    } finally {
      setLoading(false)
    }
  }

  function startEdit(product: Product) {
    setSelectedProduct(product)
  }

  function clearSelection() {
    setSelectedProduct(null)
  }

  return {
    products,
    loading,
    error,
    selectedProduct,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    startEdit,
    clearSelection,
  }
}
