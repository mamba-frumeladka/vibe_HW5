import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import type { Product, ProductsResponse } from './types'

import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)

  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(
          'https://dummyjson.com/products?limit=30'
        )

        if (!response.ok) {
          throw new Error('Ошибка загрузки')
        }

        const data: ProductsResponse = await response.json()
        setProducts(data.products)
      } catch {
        setError(true)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProducts()
  }, [])

  function handleToggleFavorite(id: number) {
    setFavoriteIds((prev) =>
      prev.includes(id)
        ? prev.filter((favoriteId) => favoriteId !== id)
        : [...prev, id]
    )
  }

  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id)
  )

  
return (
  <main className="mx-auto max-w-5xl p-6">
    <Navigation favoritesCount={favoriteIds.length} />

    <Routes>
      <Route
        path="/"
        element={
          <CatalogPage
            products={products}
            isLoading={isLoading}
            error={error}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
          />
        }
      />

      <Route
        path="/favorites"
        element={
          <FavoritesPage
            products={favoriteProducts}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
          />
        }
      />

      <Route
        path="/products/:id"
        element={
          <ProductPage
            products={products}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
          />
        }
      />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </main>
)
}

