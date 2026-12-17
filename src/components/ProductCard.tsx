import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <article className="rounded-lg border border-gray-200 p-4">
      <Link to={`/products/${product.id}`}>
        <h2 className="font-semibold hover:text-blue-600">
          {product.title}
        </h2>
      </Link>

      <p className="mt-2 text-sm text-gray-500">
        {product.category}
      </p>

      <p className="mt-3 font-bold">
        {product.price}
      </p>

      <button
        onClick={() => onToggleFavorite(product.id)}
        className="mt-4 rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-100"
      >
        {isFavorite ? '★ В избранном' : '☆ В избранное'}
      </button>
    </article>
  )
}
