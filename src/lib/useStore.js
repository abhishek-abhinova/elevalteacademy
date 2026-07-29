import { useEffect, useState } from 'react'
import { getCourses, getBlogs, getWebinars, getContacts, getTestimonials } from './store'

/**
 * Subscribe a public page to a store collection so admin edits show up
 * immediately — both in this tab (custom event) and in other tabs ('storage').
 * Records saved as drafts (active === false) are filtered out.
 */
function useStoreCollection(read) {
  const [items, setItems] = useState(read)

  useEffect(() => {
    const sync = () => setItems(read())
    window.addEventListener('elevAIte_store_updated', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('elevAIte_store_updated', sync)
      window.removeEventListener('storage', sync)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return items.filter(i => i.active !== false)
}

export const usePublishedCourses = () => useStoreCollection(getCourses)
export const usePublishedBlogs = () => useStoreCollection(getBlogs)
export const usePublishedWebinars = () => useStoreCollection(getWebinars)
export const useStoredContacts = () => useStoreCollection(getContacts)
export const usePublishedTestimonials = () => useStoreCollection(getTestimonials)
