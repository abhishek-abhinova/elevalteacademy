import { useEffect, useState } from 'react'
import { getCourses, getBlogs, getContacts } from './store'

/**
 * Fetch data from the API with a dynamic local storage fallback.
 * If the backend is unreachable, the component works with the live
 * editable store from local storage so edits reflect instantly.
 */
export function useApiData(fetcher, fallback) {
  const [data, setData] = useState(fallback)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const reloadData = () => {
    let active = true
    setLoading(true)

    fetcher()
      .then((res) => {
        if (!active) return
        setData(res?.data ?? fallback)
        setError(null)
      })
      .catch((err) => {
        if (!active) return
        setData(fallback)
        setError(err)
      })
      .finally(() => active && setLoading(false))

    return () => { active = false }
  }

  useEffect(() => {
    reloadData()

    const handleStoreChange = () => {
      // Re-evaluate fallback dynamically
      if (Array.isArray(fallback)) {
        if (fallback[0]?.skills) {
          setData(getCourses())
        } else if (fallback[0]?.excerpt) {
          setData(getBlogs())
        } else if (fallback[0]?.email) {
          setData(getContacts())
        }
      }
    }

    window.addEventListener('elevAIte_store_updated', handleStoreChange)
    return () => window.removeEventListener('elevAIte_store_updated', handleStoreChange)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { data, loading, error }
}
