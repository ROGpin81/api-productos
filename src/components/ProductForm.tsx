import type { FormEvent, ChangeEvent } from 'react'
import { useEffect, useState } from 'react'
import { Input } from './Input'
import type { Product, ProductFormValues } from '../types/product'
import Swal from 'sweetalert2'

interface ProductFormProps {
  selectedProduct: Product | null
  onCreate: (values: ProductFormValues) => void
  onUpdate: (values: ProductFormValues) => void
  onCancelEdit: () => void
}

const INITIAL_FORM: ProductFormValues = {
  title: '',
  price: 0,
  description: '',
}

export function ProductForm({
  selectedProduct,
  onCreate,
  onUpdate,
  onCancelEdit,
}: ProductFormProps) {
  const [formValues, setFormValues] = useState<ProductFormValues>(INITIAL_FORM)

  useEffect(() => {
    if (selectedProduct) {
      setFormValues({
        id: selectedProduct.id,
        title: selectedProduct.title,
        price: selectedProduct.price,
        description: selectedProduct.description,
      })
    } else {
      setFormValues(INITIAL_FORM)
    }
  }, [selectedProduct])

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target

    setFormValues(prev => ({
      ...prev,
      [name]: name === 'price' ? Number(value) : value,
    }))
  }

  function validate(): boolean {
    if (!formValues.title.trim()) {
      Swal.fire('Validación', 'El título es obligatorio', 'warning')
      return false
    }
    if (!formValues.description.trim()) {
      Swal.fire('Validación', 'La descripción es obligatoria', 'warning')
      return false
    }
    if (!formValues.price || formValues.price <= 0) {
      Swal.fire('Validación', 'El precio debe ser mayor que 0', 'warning')
      return false
    }
    return true
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!validate()) return

    if (formValues.id) {
      onUpdate(formValues)
    } else {
      onCreate(formValues)
    }
  }

  function handleCancel() {
    setFormValues(INITIAL_FORM)
    onCancelEdit()
  }

  const isEditing = Boolean(formValues.id)

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
    >
      <h2 className="text-lg font-semibold text-slate-800">
        {isEditing ? 'Editar producto' : 'Crear nuevo producto'}
      </h2>

      <Input
        label="Título"
        name="title"
        value={formValues.title}
        onChange={handleChange}
        placeholder="Nombre del producto"
        required
      />

      <Input
        label="Precio"
        name="price"
        type="number"
        value={formValues.price}
        onChange={handleChange}
        placeholder="0.00"
        required
      />

      <div className="flex flex-col gap-1">
        <label
          htmlFor="description"
          className="text-sm font-medium text-slate-700"
        >
          Descripción
        </label>
        <textarea
          id="description"
          name="description"
          value={formValues.description}
          onChange={handleChange}
          className="min-h-[20] rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          placeholder="Descripción del producto"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-300"
        >
          {isEditing ? 'Guardar cambios' : 'Crear producto'}
        </button>

        {isEditing && (
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Cancelar edición
          </button>
        )}
      </div>
    </form>
  )
}
