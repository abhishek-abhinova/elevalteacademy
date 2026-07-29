import { useMemo, useState, useEffect } from 'react'

/**
 * List-view plumbing shared by every admin manager: text search, category and
 * status filtering, sorting, pagination and row selection.
 *
 * @param items       full array of records
 * @param searchKeys  fields to match the search term against
 * @param pageSize    rows per page
 */
export function useCollection(items, { searchKeys = ['title'], pageSize = 8 } = {}) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [status, setStatus] = useState('All')
  const [sort, setSort] = useState('newest')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState([])

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(items.map(i => i.category).filter(Boolean))).sort()],
    [items]
  )

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()

    let list = items.filter(item => {
      const matchesSearch =
        term === '' ||
        searchKeys.some(key => {
          const value = item[key]
          if (Array.isArray(value)) return value.some(v => String(v).toLowerCase().includes(term))
          return String(value ?? '').toLowerCase().includes(term)
        })

      const matchesCategory = category === 'All' || item.category === category

      const isActive = item.active !== false
      const matchesStatus =
        status === 'All' ||
        (status === 'Published' && isActive) ||
        (status === 'Draft' && !isActive) ||
        item.status === status

      return matchesSearch && matchesCategory && matchesStatus
    })

    list = [...list]
    switch (sort) {
      case 'az': list.sort((a, b) => String(a.title).localeCompare(String(b.title))); break
      case 'za': list.sort((a, b) => String(b.title).localeCompare(String(a.title))); break
      case 'category': list.sort((a, b) => String(a.category).localeCompare(String(b.category))); break
      case 'oldest': list.reverse(); break
      default: break // 'newest' — store already prepends new records
    }
    return list
  }, [items, search, category, status, sort, searchKeys])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, pageCount)
  const paged = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)

  // Reset to the first page whenever the result set changes shape.
  useEffect(() => { setPage(1) }, [search, category, status, sort])

  // Drop selections for rows that no longer exist.
  useEffect(() => {
    setSelected(prev => prev.filter(id => items.some(i => String(i.id) === String(id))))
  }, [items])

  const toggleSelect = id =>
    setSelected(prev => (prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]))

  const allOnPageSelected = paged.length > 0 && paged.every(i => selected.includes(i.id))

  const toggleSelectAllOnPage = () =>
    setSelected(prev =>
      allOnPageSelected
        ? prev.filter(id => !paged.some(i => i.id === id))
        : [...new Set([...prev, ...paged.map(i => i.id)])]
    )

  const isFiltered = search !== '' || category !== 'All' || status !== 'All'

  const resetFilters = () => {
    setSearch(''); setCategory('All'); setStatus('All'); setSort('newest')
  }

  return {
    search, setSearch,
    category, setCategory, categories,
    status, setStatus,
    sort, setSort,
    page: safePage, setPage, pageCount, pageSize,
    filtered, paged,
    selected, setSelected, toggleSelect,
    allOnPageSelected, toggleSelectAllOnPage,
    isFiltered, resetFilters,
  }
}

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'az', label: 'Title A–Z' },
  { value: 'za', label: 'Title Z–A' },
  { value: 'category', label: 'Category' },
]
