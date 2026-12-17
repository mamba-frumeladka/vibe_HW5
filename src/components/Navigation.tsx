import { Link } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

export default function Navigation({
  favoritesCount,
}: NavigationProps) {
  return (
    <nav className="mb-8 flex gap-6 border-b border-gray-200 pb-4">
      <Link to="/" className="font-medium hover:text-blue-600">
        Каталог
      </Link>

      <Link to="/favorites" className="font-medium hover:text-blue-600">
        Избранное ({favoritesCount})
      </Link>
    </nav>
  )
}
