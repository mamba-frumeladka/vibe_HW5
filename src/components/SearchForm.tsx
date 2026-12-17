interface SearchFormProps {
  value: string
  error: string
  onChange: (value: string) => void
  onSearch: () => void
  onReset: () => void
}

export default function SearchForm({
  value,
  error,
  onChange,
  onSearch,
  onReset,
}: SearchFormProps) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch()
  }

 return (
  <form onSubmit={handleSubmit} className="mb-6">
    <div className="flex flex-col gap-2 sm:flex-row">
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Введите название товара"
        className="min-w-0 flex-1 rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
      />

      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
      >
        Найти
      </button>

      <button
        type="button"
        onClick={onReset}
        className="rounded-lg border border-gray-300 px-6 py-3 hover:bg-gray-100"
      >
        Сбросить
      </button>
    </div>

    {error && (
      <p className="mt-2 text-sm text-red-600">{error}</p>
    )}
  </form>
)
}
