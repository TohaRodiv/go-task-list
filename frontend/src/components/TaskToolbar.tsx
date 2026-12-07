import type { SortDirection } from '../api/types'

type TaskToolbarProps = {
  search: string
  onSearchChange: (value: string) => void
  sort: SortDirection
  onSortChange: (value: SortDirection) => void
  isFetching: boolean
}

export function TaskToolbar({
  search,
  onSearchChange,
  sort,
  onSortChange,
  isFetching,
}: TaskToolbarProps) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Поиск по названию…"
          className="w-full rounded-xl border border-border bg-black/20 px-4 py-2.5 text-sm outline-none transition placeholder:text-muted focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
          autoComplete="off"
        />
        {isFetching && (
          <span
            className="pointer-events-none absolute right-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent animate-pulse"
            aria-hidden
          />
        )}
      </div>
      <div className="flex shrink-0 gap-2">
        <SortButton
          active={sort === ''}
          label="По умолчанию"
          onClick={() => onSortChange('')}
        />
        <SortButton
          active={sort === 'asc'}
          label="ID ↑"
          onClick={() => onSortChange('asc')}
        />
        <SortButton
          active={sort === 'desc'}
          label="ID ↓"
          onClick={() => onSortChange('desc')}
        />
      </div>
    </div>
  )
}

function SortButton({
  active,
  label,
  onClick,
}: {
  active: boolean
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
        active
          ? 'bg-accent/15 text-accent ring-1 ring-accent/30'
          : 'border border-border text-muted hover:border-accent/30 hover:text-white'
      }`}
    >
      {label}
    </button>
  )
}