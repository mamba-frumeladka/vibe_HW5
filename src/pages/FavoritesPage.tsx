import type { Product } from '../types'
import ProductCard from '../components/ProductCard'

interface FavoritesPageProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({
  products,
  favoriteIds,
  onToggleFavorite,
}: FavoritesPageProps) {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">
        Избранное
      </h1>

      {products.length === 0 ? (
        <p>В избранном пока ничего нет</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favoriteIds.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </>
  )
}
