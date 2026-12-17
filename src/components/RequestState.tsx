interface RequestStateProps {
  isLoading: boolean
  error: boolean
}

export default function RequestState({
  isLoading,
  error,
}: RequestStateProps) {
  if (isLoading) {
    return <p>Загрузка товаров…</p>
  }

  if (error) {
    return <p>Не удалось загрузить товары</p>
  }

  return null
}
