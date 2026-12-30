interface BookSearchProps {
  query: string
  found: number
  total: number
  onChange: (query: string) => void
}

export function BookSearch({ query, found, total, onChange }: BookSearchProps) {
  return (
    <div className="search">
      <label>
        Поиск по названию или автору
        <input
          type="search"
          name="query"
          value={query}
          autoComplete="off"
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
      <p className="counter" role="status">
        Показано {found} из {total}
      </p>
    </div>
  )
}
