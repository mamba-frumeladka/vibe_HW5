import { useParams, Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductPageProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({
  products,
  favoriteIds,
  onToggleFavorite,
}: ProductPageProps) {
  const { id } = useParams<{ id: string }>()

  const product = products.find(
    (item) => item.id === Number(id)
  )

  if (!product) {
    return <p>Товар не найден</p>
  }

  const isFavorite = favoriteIds.includes(product.id)

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">
        {product.title}
      </h1>

      <p className="mb-2 text-gray-500">
        Категория: {product.category}
      </p>

      <p className="mb-6 text-xl font-bold">
        {product.price}
      </p>

      <button
        onClick={() => onToggleFavorite(product.id)}
        className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
      >
        {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
      </button>

      <div className="mt-6">
        <Link to="/" className="text-blue-600 hover:underline">
          Вернуться в каталог
        </Link>
      </div>
    </div>
  )
}
