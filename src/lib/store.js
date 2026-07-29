import {
  courses as defaultCourses,
  blogs as defaultBlogs,
  webinars as defaultWebinars,
  testimonials as defaultTestimonials,
} from '../data/data'

// Initial Storage Keys
const COURSES_KEY = 'elevAIte_dynamic_courses'
const BLOGS_KEY = 'elevAIte_dynamic_blogs'
const WEBINARS_KEY = 'elevAIte_dynamic_webinars'
const CONTACTS_KEY = 'elevAIte_dynamic_contacts'
const ENROLLMENTS_KEY = 'elevAIte_dynamic_enrollments'
const TESTIMONIALS_KEY = 'elevAIte_dynamic_testimonials'

// Dispatch custom event to notify components when data changes
function notifyListeners() {
  window.dispatchEvent(new Event('elevAIte_store_updated'))
}

// ── Shared helpers ──────────────────────────────────────────────

export function createSlug(title = '') {
  return String(title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
}

/** Make a slug unique within a list (appends -2, -3, … when taken). */
function uniqueSlug(list, title, ignoreId = null) {
  const base = createSlug(title) || 'item'
  let slug = base
  let n = 2
  while (list.some(i => i.slug === slug && String(i.id) !== String(ignoreId))) {
    slug = `${base}-${n++}`
  }
  return slug
}

function nextId(list) {
  const numeric = list.map(i => Number(String(i.id).replace(/\D/g, ''))).filter(n => !Number.isNaN(n))
  return numeric.length > 0 ? Math.max(...numeric) + 1 : 1
}

export function formatDate(d = new Date()) {
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function readList(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch (e) {
    console.error(`Failed to load ${key} from storage`, e)
  }
  return fallback
}

/**
 * Persist a list. localStorage caps out around 5 MB — mostly a risk when
 * base64 images are embedded — so surface a clear error instead of failing
 * silently and losing the edit.
 */
function writeList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list))
    notifyListeners()
    return { ok: true }
  } catch (e) {
    const quotaHit = e?.name === 'QuotaExceededError' || e?.code === 22
    console.error(`Failed to save ${key}`, e)
    return {
      ok: false,
      error: quotaHit
        ? 'Browser storage is full. Use image URLs instead of uploads, or delete unused items.'
        : 'Could not save changes to browser storage.',
    }
  }
}

// ── COURSES ─────────────────────────────────────────────────────

export function getCourses() {
  return readList(COURSES_KEY, defaultCourses)
}

export function saveCourses(coursesList) {
  return writeList(COURSES_KEY, coursesList)
}

export function addCourse(course) {
  const current = getCourses()
  const newCourse = {
    color: 'from-blue-600 to-cyan-500',
    duration: '6 Months',
    level: 'Intermediate',
    ...course,
    id: nextId(current),
    slug: uniqueSlug(current, course.slug || course.title),
    active: course.active !== false,
    created_at: formatDate(),
  }
  const result = saveCourses([newCourse, ...current])
  return { ...result, item: newCourse }
}

export function updateCourse(id, updatedFields) {
  const current = getCourses()
  const updated = current.map(c => {
    if (String(c.id) !== String(id)) return c
    const merged = { ...c, ...updatedFields }
    // Keep the slug in step with a renamed title unless one was passed explicitly.
    if (updatedFields.title && !updatedFields.slug) {
      merged.slug = uniqueSlug(current, updatedFields.title, id)
    }
    return merged
  })
  return saveCourses(updated)
}

export function deleteCourse(id) {
  return saveCourses(getCourses().filter(c => String(c.id) !== String(id)))
}

export function duplicateCourse(id) {
  const current = getCourses()
  const source = current.find(c => String(c.id) === String(id))
  if (!source) return { ok: false, error: 'Course not found.' }
  const copy = {
    ...source,
    id: nextId(current),
    title: `${source.title} (Copy)`,
    slug: uniqueSlug(current, `${source.title} copy`),
    active: false,
    created_at: formatDate(),
  }
  const idx = current.findIndex(c => String(c.id) === String(id))
  const next = [...current]
  next.splice(idx + 1, 0, copy)
  return { ...saveCourses(next), item: copy }
}

// ── BLOGS ───────────────────────────────────────────────────────

export function getBlogs() {
  const list = readList(BLOGS_KEY, defaultBlogs)
  return list.map(b => {
    if (!b.content) {
      const match = defaultBlogs.find(d => String(d.id) === String(b.id) || d.slug === b.slug)
      if (match && match.content) {
        return { ...b, content: match.content }
      }
    }
    return b
  })
}


export function saveBlogs(blogsList) {
  return writeList(BLOGS_KEY, blogsList)
}

export function addBlog(blog) {
  const current = getBlogs()
  const newBlog = {
    readTime: '5 min read',
    image: '/blog_genai.jpg',
    featured: false,
    ...blog,
    id: nextId(current),
    slug: uniqueSlug(current, blog.slug || blog.title),
    date: blog.date || formatDate(),
    author: blog.author || 'ElevAIte Research',
    active: blog.active !== false,
  }
  const result = saveBlogs([newBlog, ...current])
  return { ...result, item: newBlog }
}

export function updateBlog(id, updatedFields) {
  const current = getBlogs()
  const updated = current.map(b => {
    if (String(b.id) !== String(id)) return b
    const merged = { ...b, ...updatedFields }
    if (updatedFields.title && !updatedFields.slug) {
      merged.slug = uniqueSlug(current, updatedFields.title, id)
    }
    return merged
  })
  return saveBlogs(updated)
}

export function deleteBlog(id) {
  return saveBlogs(getBlogs().filter(b => String(b.id) !== String(id)))
}

export function duplicateBlog(id) {
  const current = getBlogs()
  const source = current.find(b => String(b.id) === String(id))
  if (!source) return { ok: false, error: 'Article not found.' }
  const copy = {
    ...source,
    id: nextId(current),
    title: `${source.title} (Copy)`,
    slug: uniqueSlug(current, `${source.title} copy`),
    featured: false,
    active: false,
    date: formatDate(),
  }
  const idx = current.findIndex(b => String(b.id) === String(id))
  const next = [...current]
  next.splice(idx + 1, 0, copy)
  return { ...saveBlogs(next), item: copy }
}

/** Only one article can hold the featured slot on the resources page. */
export function setFeaturedBlog(id) {
  const updated = getBlogs().map(b => ({ ...b, featured: String(b.id) === String(id) }))
  return saveBlogs(updated)
}

// ── WEBINARS ────────────────────────────────────────────────────

export const WEBINAR_STATUSES = ['Live Registration', 'On-Demand', 'Upcoming', 'Archived']

export function getWebinars() {
  return readList(WEBINARS_KEY, defaultWebinars)
}

export function saveWebinars(webinarsList) {
  return writeList(WEBINARS_KEY, webinarsList)
}

export function addWebinar(webinar) {
  const current = getWebinars()
  const id = nextId(current)
  const newWebinar = {
    duration: '60 mins',
    status: 'Upcoming',
    image: '/blog_genai.jpg',
    topics: [],
    ...webinar,
    id: `webinar-${id}`,
    slug: uniqueSlug(current, webinar.slug || webinar.title),
    speaker: webinar.speaker || 'ElevAIte Faculty',
    active: webinar.active !== false,
    created_at: formatDate(),
  }
  const result = saveWebinars([newWebinar, ...current])
  return { ...result, item: newWebinar }
}

export function updateWebinar(id, updatedFields) {
  const current = getWebinars()
  const updated = current.map(w => {
    if (String(w.id) !== String(id)) return w
    const merged = { ...w, ...updatedFields }
    if (updatedFields.title && !updatedFields.slug) {
      merged.slug = uniqueSlug(current, updatedFields.title, id)
    }
    return merged
  })
  return saveWebinars(updated)
}

export function deleteWebinar(id) {
  return saveWebinars(getWebinars().filter(w => String(w.id) !== String(id)))
}

export function duplicateWebinar(id) {
  const current = getWebinars()
  const source = current.find(w => String(w.id) === String(id))
  if (!source) return { ok: false, error: 'Webinar not found.' }
  const copy = {
    ...source,
    id: `webinar-${nextId(current)}`,
    title: `${source.title} (Copy)`,
    slug: uniqueSlug(current, `${source.title} copy`),
    active: false,
    created_at: formatDate(),
  }
  const idx = current.findIndex(w => String(w.id) === String(id))
  const next = [...current]
  next.splice(idx + 1, 0, copy)
  return { ...saveWebinars(next), item: copy }
}

// ── CONTACT ENQUIRIES ───────────────────────────────────────────

export const CONTACT_STATUSES = ['New', 'Contacted', 'Closed']

const defaultContacts = [
  {
    id: 1,
    name: 'Vikram Malhotra',
    email: 'vikram.m@techcorp.com',
    phone: '+91 98765 43210',
    company: 'TechCorp Enterprise',
    role: 'VP Engineering',
    message: 'Looking for custom Generative AI and LLM upskilling for our 50+ senior architects.',
    status: 'New',
    created_at: 'Jan 24, 2025',
  },
  {
    id: 2,
    name: 'Ananya Sharma',
    email: 'ananya.s@cloudtech.io',
    phone: '+91 91234 56789',
    company: 'CloudTech Systems',
    role: 'L&D Lead',
    message: 'Requesting proposal for weekend AWS Cloud Architecture masterclasses.',
    status: 'Contacted',
    created_at: 'Jan 22, 2025',
  },
]

export function getContacts() {
  try {
    const raw = localStorage.getItem(CONTACTS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch (e) {
    console.error('Failed to load contacts from storage', e)
  }
  return defaultContacts
}

export function saveContacts(contactsList) {
  return writeList(CONTACTS_KEY, contactsList)
}

export function addContact(contact) {
  const current = getContacts()
  const newContact = {
    ...contact,
    id: nextId(current),
    status: contact.status || 'New',
    created_at: formatDate(),
  }
  const result = saveContacts([newContact, ...current])
  return { ...result, item: newContact }
}

export function updateContact(id, fields) {
  const updated = getContacts().map(c => (String(c.id) === String(id) ? { ...c, ...fields } : c))
  return saveContacts(updated)
}

export function updateContactStatus(id, status) {
  return updateContact(id, { status })
}

export function deleteContact(id) {
  return saveContacts(getContacts().filter(c => String(c.id) !== String(id)))
}

// ── COURSE ENROLLMENTS ──────────────────────────────────────────

export const ENROLLMENT_STATUSES = ['Pending', 'Confirmed', 'Enrolled', 'Cancelled']
export const BATCH_PREFERENCES = ['Weekend (Sat–Sun)', 'Weekday Evening', 'Fast-track', 'Flexible / Self-paced']
export const EXPERIENCE_LEVELS = ['Student / Fresher', '0–2 years', '3–5 years', '6–10 years', '10+ years']

export function getEnrollments() {
  try {
    const raw = localStorage.getItem(ENROLLMENTS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch (e) {
    console.error('Failed to load enrollments from storage', e)
  }
  return []
}

export function saveEnrollments(list) {
  return writeList(ENROLLMENTS_KEY, list)
}

/** Human-friendly reference shown to the applicant on the success screen. */
function enrollmentRef(id) {
  return `ELV-${String(new Date().getFullYear()).slice(-2)}${String(id).padStart(4, '0')}`
}

export function addEnrollment(enrollment) {
  const current = getEnrollments()
  const id = nextId(current)
  const newEnrollment = {
    ...enrollment,
    id,
    reference: enrollmentRef(id),
    status: 'Pending',
    created_at: formatDate(),
    submitted_at: new Date().toISOString(),
  }
  const result = saveEnrollments([newEnrollment, ...current])
  return { ...result, item: newEnrollment }
}

export function updateEnrollment(id, fields) {
  const updated = getEnrollments().map(e => (String(e.id) === String(id) ? { ...e, ...fields } : e))
  return saveEnrollments(updated)
}

export function updateEnrollmentStatus(id, status) {
  return updateEnrollment(id, { status })
}

export function deleteEnrollment(id) {
  return saveEnrollments(getEnrollments().filter(e => String(e.id) !== String(id)))
}

export function bulkSetEnrollmentStatus(ids, status) {
  const set = new Set(ids.map(String))
  return saveEnrollments(getEnrollments().map(e => (set.has(String(e.id)) ? { ...e, status } : e)))
}

// ── TESTIMONIALS ─────────────────────────────────────────────────

export function getTestimonials() {
  return readList(TESTIMONIALS_KEY, defaultTestimonials)
}

export function saveTestimonials(testimonialsList) {
  return writeList(TESTIMONIALS_KEY, testimonialsList)
}

export function addTestimonial(testimonial) {
  const current = getTestimonials()
  const newTestimonial = {
    ...testimonial,
    id: nextId(current),
    created_at: formatDate(),
  }
  const result = saveTestimonials([newTestimonial, ...current])
  return { ...result, item: newTestimonial }
}

export function updateTestimonial(id, updatedFields) {
  const current = getTestimonials()
  const updated = current.map(t => {
    if (String(t.id) !== String(id)) return t
    return { ...t, ...updatedFields }
  })
  return saveTestimonials(updated)
}

export function deleteTestimonial(id) {
  return saveTestimonials(getTestimonials().filter(t => String(t.id) !== String(id)))
}

export function duplicateTestimonial(id) {
  const current = getTestimonials()
  const source = current.find(t => String(t.id) === String(id))
  if (!source) return { ok: false, error: 'Testimonial not found.' }
  const copy = {
    ...source,
    id: nextId(current),
    name: `${source.name} (Copy)`,
    created_at: formatDate(),
  }
  const idx = current.findIndex(t => String(t.id) === String(id))
  const next = [...current]
  next.splice(idx + 1, 0, copy)
  return { ...saveTestimonials(next), item: copy }
}

// ── BULK OPERATIONS ─────────────────────────────────────────────

const RESOURCES = {
  courses: { get: getCourses, save: saveCourses },
  blogs: { get: getBlogs, save: saveBlogs },
  webinars: { get: getWebinars, save: saveWebinars },
  contacts: { get: getContacts, save: saveContacts },
  enrollments: { get: getEnrollments, save: saveEnrollments },
  testimonials: { get: getTestimonials, save: saveTestimonials },
}

/** Remove many records at once. `type` is a key of RESOURCES. */
export function bulkDelete(type, ids) {
  const res = RESOURCES[type]
  if (!res) return { ok: false, error: `Unknown resource "${type}".` }
  const set = new Set(ids.map(String))
  return res.save(res.get().filter(i => !set.has(String(i.id))))
}

/** Publish / unpublish many records at once. */
export function bulkSetActive(type, ids, active) {
  const res = RESOURCES[type]
  if (!res) return { ok: false, error: `Unknown resource "${type}".` }
  const set = new Set(ids.map(String))
  return res.save(res.get().map(i => (set.has(String(i.id)) ? { ...i, active } : i)))
}

/** Set the status field on many contacts at once. */
export function bulkSetContactStatus(ids, status) {
  const set = new Set(ids.map(String))
  return saveContacts(getContacts().map(c => (set.has(String(c.id)) ? { ...c, status } : c)))
}

// ── BACKUP / RESET ──────────────────────────────────────────────

/** Full snapshot of every editable collection, for JSON backup. */
export function exportAll() {
  return {
    exported_at: new Date().toISOString(),
    courses: getCourses(),
    blogs: getBlogs(),
    webinars: getWebinars(),
    contacts: getContacts(),
    enrollments: getEnrollments(),
    testimonials: getTestimonials(),
  }
}

/** Restore from a snapshot produced by exportAll(). */
export function importAll(snapshot) {
  if (!snapshot || typeof snapshot !== 'object') {
    return { ok: false, error: 'That file is not a valid ElevAIte backup.' }
  }
  const results = []
  if (Array.isArray(snapshot.courses)) results.push(saveCourses(snapshot.courses))
  if (Array.isArray(snapshot.blogs)) results.push(saveBlogs(snapshot.blogs))
  if (Array.isArray(snapshot.webinars)) results.push(saveWebinars(snapshot.webinars))
  if (Array.isArray(snapshot.contacts)) results.push(saveContacts(snapshot.contacts))
  if (Array.isArray(snapshot.enrollments)) results.push(saveEnrollments(snapshot.enrollments))
  if (Array.isArray(snapshot.testimonials)) results.push(saveTestimonials(snapshot.testimonials))

  if (results.length === 0) return { ok: false, error: 'The backup contained no recognised collections.' }
  const failed = results.find(r => !r.ok)
  return failed || { ok: true }
}

/** Drop all local edits and fall back to the bundled seed data. */
export function resetAll() {
  ;[COURSES_KEY, BLOGS_KEY, WEBINARS_KEY, CONTACTS_KEY, ENROLLMENTS_KEY, TESTIMONIALS_KEY].forEach(k => localStorage.removeItem(k))
  notifyListeners()
  return { ok: true }
}

export function resetResource(type) {
  const keys = {
    courses: COURSES_KEY, blogs: BLOGS_KEY, webinars: WEBINARS_KEY,
    contacts: CONTACTS_KEY, enrollments: ENROLLMENTS_KEY, testimonials: TESTIMONIALS_KEY,
  }
  const key = keys[type]
  if (!key) return { ok: false, error: `Unknown resource "${type}".` }
  localStorage.removeItem(key)
  notifyListeners()
  return { ok: true }
}
