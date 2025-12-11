// src/App.tsx
import { ProductForm } from './components/ProductForm'
import { ProductTable } from './components/ProductTable'
import { useProducts } from './hooks/useProducts'

function App() {
  const {
    products,
    loading,
    error,
    selectedProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    startEdit,
    clearSelection,
  } = useProducts()

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold text-slate-900">
            Gestión de Productos
          </h1>
          <span className="text-xs font-medium uppercase tracking-wider text-indigo-600">
            React + TypeScript + Tailwind + Axios
          </span>
        </div>
      </header>

      <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6">
        {loading && (
          <div className="rounded-md border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm text-indigo-700">
            Cargando, por favor espera...
          </div>
        )}

        {error && (
          <div className="rounded-md border border-rose-100 bg-rose-50 px-4 py-2 text-sm text-rose-700">
            {error}
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.8fr)]">
          <ProductForm
            selectedProduct={selectedProduct}
            onCreate={createProduct}
            onUpdate={updateProduct}
            onCancelEdit={clearSelection}
          />

          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">
                Lista de productos
              </h2>
              <p className="text-xs text-slate-500">
                Total: <span className="font-semibold">{products.length}</span>
              </p>
            </div>

            <ProductTable
              products={products}
              onEdit={startEdit}
              onDelete={deleteProduct}
            />
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
