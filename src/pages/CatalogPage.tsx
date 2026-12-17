import { useState } from 'react'
import type { Product } from '../types'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'

interface CatalogPageProps {
  products: Product[]
  isLoading: boolean
  error: boolean
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({
  products,
  isLoading,
  error,
  favoriteIds,
  onToggleFavorite,
}: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [searchError, setSearchError] = useState('')

  function handleSearch() {
    const trimmedQuery = searchQuery.trim()

    if (trimmedQuery.length === 0) {
      setSearchError('Введите название товара')
      return
    }

    if (trimmedQuery.length < 2) {
      setSearchError('Введите минимум 2 символа')
      return
    }

    setSearchError('')
    setSearchTerm(trimmedQuery)
  }

  function handleReset() {
    setSearchQuery('')
    setSearchTerm('')
    setSearchError('')
  }

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">
        Каталог товаров
      </h1>

      <SearchForm
        value={searchQuery}
        error={searchError}
        onChange={setSearchQuery}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      <RequestState isLoading={isLoading} error={error} />

      {!isLoading && !error && (
        <>
          {filteredProducts.length > 0 ? (
            <ProductList
              products={filteredProducts}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />
          ) : (
            <p>Ничего не найдено</p>
          )}
        </>
      )}
    </>
  )
}
