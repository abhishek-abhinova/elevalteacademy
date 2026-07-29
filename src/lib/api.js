// Central API client for the Laravel backend.
// Base URL comes from Vite env (VITE_API_URL); falls back to the local dev server.

const API_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api').replace(/\/$/, '')

async function request(path, { method = 'GET', body, signal } = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    signal,
    headers: {
      Accept: 'application/json',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  let data = null
  try {
    data = await res.json()
  } catch {
    // non-JSON response (e.g. 500 HTML) — leave data null
  }

  if (!res.ok) {
    const error = new Error(data?.message || `Request failed (${res.status})`)
    error.status = res.status
    error.errors = data?.errors || {}
    throw error
  }

  return data
}

export const api = {
  getCourses: (params = {}) => {
    const qs = new URLSearchParams(params).toString()
    return request(`/courses${qs ? `?${qs}` : ''}`)
  },
  getCourse: (slug) => request(`/courses/${slug}`),
  getBlogs: (params = {}) => {
    const qs = new URLSearchParams(params).toString()
    return request(`/blogs${qs ? `?${qs}` : ''}`)
  },
  getBlog: (slug) => request(`/blogs/${slug}`),
  submitContact: (payload) => request('/contact', { method: 'POST', body: payload }),
}

export { API_URL }
