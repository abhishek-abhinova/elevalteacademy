import { useState } from 'react'
import { toast } from 'react-toastify'
import {
  Plus, Edit2, Trash2, Copy, Download, Newspaper, Eye, EyeOff,
  RotateCcw, Star, ExternalLink, Sparkles, GraduationCap,
} from 'lucide-react'
import {
  addBlog, updateBlog, deleteBlog, duplicateBlog, setFeaturedBlog,
  bulkDelete, bulkSetActive, resetResource, getCourses,
} from '../../lib/store'
import {
  Modal, ConfirmDialog, Field, TextInput, TextArea, SelectInput, TagInput, ImagePicker,
  Toolbar, BulkBar, StatusPill, EmptyState, Pagination, PageHeader,
  Checkbox, Toggle, downloadCSV,
} from './ui'
import { useCollection, SORT_OPTIONS } from './useCollection'

const emptyForm = {
  title: '', category: '', author: 'ElevAIte Research',
  excerpt: '', content: '', image: '/blog_genai.jpg', tags: [],
  featured: false, active: true,
  promotedCourseIds: [], promotedCourseId: '', promotedCtaTitle: '',
}

export default function BlogsManager({ blogs, onChanged }) {
  const c = useCollection(blogs, { searchKeys: ['title', 'category', 'author', 'excerpt', 'tags'], pageSize: 8 })
  const coursesList = getCourses()

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [confirm, setConfirm] = useState(null)

  const set = (key, value) => {
    setForm(f => ({ ...f, [key]: value }))
    setErrors(e => ({ ...e, [key]: undefined }))
  }

  const openAdd = () => {
    setEditing(null); setForm(emptyForm); setErrors({}); setModalOpen(true)
  }

  const openEdit = blog => {
    setEditing(blog)
    const initialPromoted = Array.isArray(blog.promotedCourseIds) && blog.promotedCourseIds.length > 0
      ? blog.promotedCourseIds.map(String)
      : (blog.promotedCourseId ? [String(blog.promotedCourseId)] : [])

    setForm({
      ...emptyForm,
      ...blog,
      tags: Array.isArray(blog.tags) ? blog.tags : [],
      active: blog.active !== false,
      featured: !!blog.featured,
      promotedCourseIds: initialPromoted,
      promotedCourseId: blog.promotedCourseId || (initialPromoted[0] || ''),
      promotedCtaTitle: blog.promotedCtaTitle || '',
    })
    setErrors({})
    setModalOpen(true)
  }

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Give the article a title.'
    else if (blogs.some(x => x.title.trim().toLowerCase() === form.title.trim().toLowerCase() && x.id !== editing?.id))
      e.title = 'Another article already uses this title.'
    if (!form.category.trim()) e.category = 'Category is required.'
    if (!form.author.trim()) e.author = 'Author is required.'
    if (!form.excerpt.trim()) e.excerpt = 'Write a short excerpt for the article card.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSave = e => {
    e.preventDefault()
    if (!validate()) return

    const selectedCourseIds = form.promotedCourseIds || []

    const payload = {
      title: form.title.trim(),
      category: form.category.trim(),
      author: form.author.trim(),
      excerpt: form.excerpt.trim(),
      content: form.content,
      image: form.image,
      tags: form.tags,
      featured: form.featured,
      active: form.active,
      promotedCourseIds: selectedCourseIds,
      promotedCourseId: selectedCourseIds[0] || '',
      promotedCtaTitle: form.promotedCtaTitle ? form.promotedCtaTitle.trim() : '',
    }

    const result = editing ? updateBlog(editing.id, payload) : addBlog(payload)
    if (!result.ok) { toast.error(result.error); return }

    // Featured is exclusive — promoting one article demotes the rest.
    if (form.featured) setFeaturedBlog(editing ? editing.id : result.item.id)

    toast.success(editing ? `Article "${payload.title}" updated.` : `Article "${payload.title}" published.`)
    setModalOpen(false)
    onChanged()
  }

  const run = (result, message) => {
    if (!result.ok) { toast.error(result.error); return }
    toast.success(message)
    onChanged()
  }

  const askDelete = blog => setConfirm({
    title: `Delete "${blog.title}"?`,
    message: 'This removes the article from the resources page and cannot be undone.',
    confirmLabel: 'Delete article',
    onConfirm: () => { run(deleteBlog(blog.id), `Deleted "${blog.title}".`); setConfirm(null) },
  })

  const askBulkDelete = () => setConfirm({
    title: `Delete ${c.selected.length} articles?`,
    message: 'All selected articles will be removed from the website. This cannot be undone.',
    confirmLabel: `Delete ${c.selected.length}`,
    onConfirm: () => {
      run(bulkDelete('blogs', c.selected), `Deleted ${c.selected.length} articles.`)
      c.setSelected([]); setConfirm(null)
    },
  })

  const handleExport = () => {
    downloadCSV(`elevaite_blogs_${Date.now()}.csv`, c.filtered, [
      { label: 'ID', get: r => r.id },
      { label: 'Title', get: r => r.title },
      { label: 'Slug', get: r => r.slug },
      { label: 'Category', get: r => r.category },
      { label: 'Author', get: r => r.author },
      { label: 'Date', get: r => r.date },
      { label: 'Promoted Course ID', get: r => r.promotedCourseId || 'None' },
      { label: 'Featured', get: r => (r.featured ? 'Yes' : 'No') },
      { label: 'Status', get: r => (r.active !== false ? 'Published' : 'Draft') },
      { label: 'Excerpt', get: r => r.excerpt },
    ])
    toast.success(`Exported ${c.filtered.length} articles to CSV.`)
  }

  return (
    <div>
      <PageHeader
        title={`Manage Blog Posts (${blogs.length})`}
        subtitle="Publish, edit, feature or archive editorial articles"
      >
        <button onClick={handleExport} className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold font-display hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer">
          <Download size={13} className="text-blue-600" />Export CSV
        </button>
        <button onClick={openAdd} className="px-4 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs font-display shadow-md hover:bg-blue-700 transition-colors flex items-center gap-2 cursor-pointer">
          <Plus size={16} />Publish New Article
        </button>
      </PageHeader>

      <Toolbar
        search={c.search}
        onSearch={c.setSearch}
        placeholder="Search by title, category, author, tag or excerpt…"
        filters={[
          { key: 'cat', label: 'Category', value: c.category, onChange: c.setCategory, options: c.categories.map(x => ({ value: x, label: x === 'All' ? 'All categories' : x })) },
          { key: 'status', label: 'Status', value: c.status, onChange: c.setStatus, options: [
            { value: 'All', label: 'All statuses' }, { value: 'Published', label: 'Published' }, { value: 'Draft', label: 'Draft' },
          ] },
        ]}
        sort={{ value: c.sort, onChange: c.setSort, options: SORT_OPTIONS }}
      >
        {c.isFiltered && (
          <button onClick={c.resetFilters} className="px-3 py-2.5 rounded-xl bg-blue-50 text-blue-700 text-xs font-bold font-display hover:bg-blue-100 transition-colors cursor-pointer whitespace-nowrap">
            Clear filters
          </button>
        )}
      </Toolbar>

      <BulkBar
        count={c.selected.length}
        onClear={() => c.setSelected([])}
        actions={[
          { label: 'Publish', Icon: Eye, onClick: () => { run(bulkSetActive('blogs', c.selected, true), `Published ${c.selected.length} articles.`); c.setSelected([]) } },
          { label: 'Unpublish', Icon: EyeOff, onClick: () => { run(bulkSetActive('blogs', c.selected, false), `Unpublished ${c.selected.length} articles.`); c.setSelected([]) } },
          { label: 'Delete', Icon: Trash2, tone: 'danger', onClick: askBulkDelete },
        ]}
      />

      {c.filtered.length === 0 ? (
        <EmptyState
          Icon={Newspaper}
          title={c.isFiltered ? 'No articles match those filters' : 'No articles yet'}
          message={c.isFiltered ? 'Try a different search term, category or status.' : 'Publish your first technical editorial to share insights on the website.'}
          actionLabel={c.isFiltered ? 'Clear filters' : '+ Publish New Article'}
          onAction={c.isFiltered ? c.resetFilters : openAdd}
        />
      ) : (
        <>
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-slate-50 border-b border-slate-200 font-display font-bold text-slate-900 uppercase text-[11px]">
                  <tr>
                    <th className="p-4 w-10">
                      <Checkbox checked={c.allOnPageSelected} onChange={c.toggleSelectAllOnPage} label="Select all on page" />
                    </th>
                    <th className="p-4">Article</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Author / Date</th>
                    <th className="p-4">Promoted Course</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {c.paged.map(blog => {
                    const promoted = coursesList.find(c => String(c.id) === String(blog.promotedCourseId) || c.slug === blog.promotedCourseId)
                    return (
                      <tr key={blog.id} className={`hover:bg-slate-50/60 transition-colors ${c.selected.includes(blog.id) ? 'bg-blue-50/40' : ''}`}>
                        <td className="p-4">
                          <Checkbox checked={c.selected.includes(blog.id)} onChange={() => c.toggleSelect(blog.id)} label={`Select ${blog.title}`} />
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            {blog.image
                              ? <img src={blog.image} alt="" className="w-12 h-9 rounded-lg object-cover border border-slate-200 flex-shrink-0" />
                              : <div className="w-12 h-9 rounded-lg bg-slate-100 border border-slate-200 flex-shrink-0" />}
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold font-display text-slate-900 truncate max-w-[220px]">{blog.title}</span>
                                {blog.featured && (
                                  <span className="px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 text-[9px] font-bold font-display flex items-center gap-0.5 flex-shrink-0">
                                    <Star size={9} className="fill-amber-600 text-amber-600" />Featured
                                  </span>
                                )}
                              </div>
                              <div className="text-slate-400 text-[11px] font-mono truncate max-w-[220px]">/{blog.slug}</div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4"><span className="px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-800 font-bold whitespace-nowrap">{blog.category}</span></td>
                        <td className="p-4 whitespace-nowrap">
                          <div className="text-slate-900 font-medium">{blog.author}</div>
                          <div className="text-slate-400 text-[11px]">{blog.date}</div>
                        </td>
                        <td className="p-4">
                          {promoted ? (
                            <span className="px-2 py-1 rounded-lg bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-bold font-display flex items-center gap-1 max-w-[160px] truncate" title={promoted.title}>
                              <GraduationCap size={12} className="flex-shrink-0" />
                              <span className="truncate">{promoted.title}</span>
                            </span>
                          ) : (
                            <span className="text-slate-400 text-[11px]">Default</span>
                          )}
                        </td>
                        <td className="p-4">
                          <StatusPill
                            active={blog.active !== false}
                            labels={['Published', 'Draft']}
                            onClick={() => run(updateBlog(blog.id, { active: blog.active === false }), blog.active === false ? `"${blog.title}" is live.` : `"${blog.title}" moved to drafts.`)}
                          />
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => { setFeaturedBlog(blog.id); onChanged(); toast.success(`"${blog.title}" set as featured hero article.`) }}
                              title={blog.featured ? 'Currently featured' : 'Feature on hero'}
                              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                                blog.featured ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 hover:bg-amber-50 text-slate-600 hover:text-amber-700'
                              }`}
                            >
                              <Star size={14} className={blog.featured ? 'fill-amber-600' : ''} />
                            </button>
                            <button onClick={() => openEdit(blog)} title="Edit article" className="p-2 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 transition-colors cursor-pointer">
                              <Edit2 size={14} />
                            </button>
                            <button onClick={() => askDelete(blog)} title="Delete article" className="p-2 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 transition-colors cursor-pointer">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <Pagination page={c.page} pageCount={c.pageCount} total={c.filtered.length} pageSize={c.pageSize} onPage={c.setPage} />
        </>
      )}

      {/* Add / edit modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Blog Article' : 'Publish New Technical Article'}
        subtitle={editing ? `Editing "${editing.title}"` : 'Published articles appear on the resources page immediately'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <Field label="Article Title" required error={errors.title}>
            <TextInput value={form.title} onChange={e => set('title', e.target.value)} error={errors.title} placeholder="e.g. A Masterclass Guide to RAG Architectures" />
          </Field>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Category" required error={errors.category}>
              <TextInput value={form.category} onChange={e => set('category', e.target.value)} error={errors.category} list="blog-categories" placeholder="Generative AI" />
              <datalist id="blog-categories">
                {c.categories.filter(x => x !== 'All').map(x => <option key={x} value={x} />)}
              </datalist>
            </Field>
            <Field label="Author" required error={errors.author}>
              <TextInput value={form.author} onChange={e => set('author', e.target.value)} error={errors.author} />
            </Field>
          </div>

          <Field label="Excerpt" required error={errors.excerpt} hint="Shown on the article cards — keep it to a sentence or two.">
            <TextArea rows={3} value={form.excerpt} onChange={e => set('excerpt', e.target.value)} error={errors.excerpt} />
          </Field>

          <Field label="Full article content" hint="Supports HTML & CSS formatting. HTML tags, inline styles, lists, code snippets, and custom elements will render on the article page.">
            <TextArea rows={10} value={form.content} onChange={e => set('content', e.target.value)} placeholder="<p>Write your article here...</p> <h2>Key Concepts</h2>..." />
          </Field>

          {/* Promoted Courses Promotion Section */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50/90 via-cyan-50/70 to-slate-50 border border-blue-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-bold text-slate-900 font-display">
                  Promoted Masterclasses ({(form.promotedCourseIds || []).length} Selected)
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px]">
                <button
                  type="button"
                  onClick={() => set('promotedCourseIds', coursesList.map(c => String(c.id)))}
                  className="text-blue-600 font-semibold hover:underline cursor-pointer"
                >
                  Select All
                </button>
                <span className="text-slate-300">•</span>
                <button
                  type="button"
                  onClick={() => set('promotedCourseIds', [])}
                  className="text-slate-500 font-semibold hover:underline cursor-pointer"
                >
                  Clear All
                </button>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 font-sans">
              Select one or multiple courses to promote at the bottom of this blog post with course images, key skills, and direct enrollment links.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto p-1 border border-slate-200/80 rounded-xl bg-white/80">
              {coursesList.map(cr => {
                const crId = String(cr.id)
                const isSelected = (form.promotedCourseIds || []).includes(crId)

                return (
                  <label
                    key={cr.id}
                    className={`flex items-center gap-2.5 p-2 rounded-xl border transition-all cursor-pointer select-none ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={e => {
                        const current = form.promotedCourseIds || []
                        if (e.target.checked) {
                          set('promotedCourseIds', [...current, crId])
                        } else {
                          set('promotedCourseIds', current.filter(x => x !== crId))
                        }
                      }}
                      className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 accent-blue-600 cursor-pointer"
                    />
                    <img
                      src={cr.image}
                      alt={cr.title}
                      className="w-8 h-8 rounded-lg object-cover border border-white/20 flex-shrink-0"
                      onError={e => { e.target.src = '/blog_genai.jpg' }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-bold font-display truncate leading-tight">{cr.title}</div>
                      <div className={`text-[10px] ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>{cr.category}</div>
                    </div>
                  </label>
                )
              })}
            </div>

            {(form.promotedCourseIds || []).length > 0 && (
              <Field label="Custom Banner Tagline" hint="Optional custom headline displayed above the promoted courses card section.">
                <TextInput
                  value={form.promotedCtaTitle}
                  onChange={e => set('promotedCtaTitle', e.target.value)}
                  placeholder="e.g. Recommended Masterclasses for this Executive Track"
                />
              </Field>
            )}
          </div>

          <Field label="Tags" hint="Optional keywords for search and related articles.">
            <TagInput value={form.tags} onChange={v => set('tags', v)} placeholder="LLM, RAG, Vector DB…" />
          </Field>

          <Field label="Cover image">
            <ImagePicker value={form.image} onChange={v => set('image', v)} onError={msg => toast.error(msg)} />
          </Field>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <Toggle
              checked={form.active}
              onChange={v => set('active', v)}
              label="Publish on the website"
              hint={form.active ? 'Visible on the resources page.' : 'Saved as a draft — hidden from the site.'}
            />
            <Toggle
              checked={form.featured}
              onChange={v => set('featured', v)}
              label="Feature this article"
              hint="Pins it to the hero slot. Only one article can be featured at a time."
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2.5 rounded-xl text-xs font-bold font-display text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold font-display hover:bg-blue-700 cursor-pointer shadow-md transition-colors">
              {editing ? 'Save Changes' : 'Publish Article'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!confirm}
        title={confirm?.title}
        message={confirm?.message}
        confirmLabel={confirm?.confirmLabel}
        tone={confirm?.tone}
        onConfirm={confirm?.onConfirm}
        onCancel={() => setConfirm(null)}
      />
    </div>
  )
}
