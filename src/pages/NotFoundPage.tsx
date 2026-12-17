import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="py-12 text-center">
      <h1 className="mb-4 text-3xl font-bold">
        404
      </h1>

      <p className="mb-6">
        Такая страница не найдена
      </p>

      <Link to="/" className="text-blue-600 hover:underline">
        Вернуться в каталог
      </Link>
    </div>
  )
}
