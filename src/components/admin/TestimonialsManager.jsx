import { useState } from 'react'
import { toast } from 'react-toastify'
import { Plus, Edit2, Trash2, Copy, Download, Star, Quote, Eye, EyeOff } from 'lucide-react'
import {
  addTestimonial, updateTestimonial, deleteTestimonial, duplicateTestimonial,
  bulkDelete, bulkSetActive,
} from '../../lib/store'
import {
  Modal, ConfirmDialog, Field, TextInput, TextArea, SelectInput,
  ImagePicker, Toolbar, BulkBar, StatusPill, EmptyState, Pagination,
  PageHeader, Checkbox, Toggle, downloadCSV,
} from './ui'
import { useCollection, SORT_OPTIONS } from './useCollection'

const RATING_OPTIONS = [
  { value: 5, label: '5 Stars ★★★★★' },
  { value: 4, label: '4 Stars ★★★★☆' },
  { value: 3, label: '3 Stars ★★★☆☆' },
]

const emptyForm = {
  name: '',
  role: '',
  course: 'AI & Machine Learning',
  rating: 5,
  text: '',
  image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
  active: true,
}

export default function TestimonialsManager({ testimonials = [], onChanged }) {
  const c = useCollection(testimonials, { searchKeys: ['name', 'role', 'course', 'text'], pageSize: 8 })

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
    setEditing(null)
    setForm(emptyForm)
    setErrors({})
    setModalOpen(true)
  }

  const openEdit = item => {
    setEditing(item)
    setForm({
      ...emptyForm,
      ...item,
      rating: Number(item.rating) || 5,
      active: item.active !== false,
    })
    setErrors({})
    setModalOpen(true)
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Client or reviewer name is required.'
    if (!form.role.trim()) e.role = 'Role / Title is required.'
    if (!form.text.trim()) e.text = 'Review content is required.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (!validate()) return

    const payload = {
      ...form,
      name: form.name.trim(),
      role: form.role.trim(),
      course: form.course.trim() || 'AI & Machine Learning',
      rating: Number(form.rating) || 5,
      text: form.text.trim(),
      image: form.image || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
      active: form.active,
    }

    const res = editing ? updateTestimonial(editing.id, payload) : addTestimonial(payload)
    if (!res.ok) {
      toast.error(res.error || 'Failed to save review.')
      return
    }

    toast.success(editing ? `Updated review for "${payload.name}"` : `Added review for "${payload.name}"`)
    setModalOpen(false)
    onChanged?.()
  }

  const handleToggleActive = item => {
    const res = updateTestimonial(item.id, { active: item.active === false })
    if (res.ok) {
      toast.success(item.active === false ? `Published review from ${item.name}` : `Unpublished review from ${item.name}`)
      onChanged?.()
    } else toast.error(res.error)
  }

  const handleDuplicate = item => {
    const res = duplicateTestimonial(item.id)
    if (res.ok) {
      toast.success(`Duplicated review from ${item.name}`)
      onChanged?.()
    } else toast.error(res.error)
  }

  const handleDeleteOne = item => {
    setConfirm({
      title: `Delete review from "${item.name}"?`,
      message: 'This review will be permanently removed from the live site.',
      confirmLabel: 'Delete Review',
      tone: 'danger',
      onConfirm: () => {
        const res = deleteTestimonial(item.id)
        if (res.ok) {
          toast.success(`Deleted review from "${item.name}"`)
          onChanged?.()
        } else toast.error(res.error)
      },
    })
  }

  const handleBulkDelete = () => {
    setConfirm({
      title: `Delete ${c.selected.length} reviews?`,
      message: 'The selected reviews will be removed permanently.',
      confirmLabel: 'Delete Selected',
      tone: 'danger',
      onConfirm: () => {
        const res = bulkDelete('testimonials', c.selected)
        if (res.ok) {
          toast.success(`Deleted ${c.selected.length} reviews`)
          c.setSelected([])
          onChanged?.()
        } else toast.error(res.error)
      },
    })
  }

  const handleBulkStatus = active => {
    const res = bulkSetActive('testimonials', c.selected, active)
    if (res.ok) {
      toast.success(active ? `Published ${c.selected.length} reviews` : `Drafted ${c.selected.length} reviews`)
      c.setSelected([])
      onChanged?.()
    } else toast.error(res.error)
  }

  const handleExportCSV = () => {
    downloadCSV(
      'elevAIte-reviews.csv',
      c.filtered.map(t => ({
        ...t,
        active: t.active !== false ? 'Published' : 'Draft',
      })),
      [
        { label: 'ID', get: r => r.id },
        { label: 'Client Name', get: r => r.name },
        { label: 'Role', get: r => r.role },
        { label: 'Course Track', get: r => r.course },
        { label: 'Rating', get: r => r.rating },
        { label: 'Review Text', get: r => r.text },
        { label: 'Status', get: r => r.active },
      ]
    )
    toast.success(`Exported ${c.filtered.length} reviews to CSV`)
  }

  return (
    <div>
      <PageHeader
        title={`Client Reviews & Testimonials (${testimonials.length})`}
        subtitle="Add, edit, duplicate, or unpublish verified executive reviews displayed on the website"
      >
        <button
          onClick={handleExportCSV}
          className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold font-display hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <Download size={13} className="text-blue-600" /> Export CSV
        </button>
        <button
          onClick={openAdd}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold font-display shadow-md shadow-blue-500/20 transition-all flex items-center gap-2 cursor-pointer"
        >
          <Plus size={16} /> Add New Review
        </button>
      </PageHeader>

      <Toolbar
        search={c.search}
        onSearch={c.setSearch}
        placeholder="Search reviews by client name, role, course, text…"
        filters={[
          { key: 'cat', label: 'Category', value: c.category, onChange: c.setCategory, options: c.categories.map(x => ({ value: x, label: x === 'All' ? 'All tracks' : x })) },
          { key: 'status', label: 'Status', value: c.status, onChange: c.setStatus, options: [
            { value: 'All', label: 'All statuses' }, { value: 'Published', label: 'Published' }, { value: 'Draft', label: 'Draft' },
          ] },
        ]}
        sort={{ value: c.sort, onChange: c.setSort, options: SORT_OPTIONS }}
      >
        {c.isFiltered && (
          <button
            onClick={c.resetFilters}
            className="px-3 py-2.5 rounded-xl bg-blue-50 text-blue-700 text-xs font-bold font-display hover:bg-blue-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            Clear filters
          </button>
        )}
      </Toolbar>

      <BulkBar
        count={c.selected.length}
        onClear={() => c.setSelected([])}
        actions={[
          { label: 'Publish', Icon: Eye, onClick: () => handleBulkStatus(true) },
          { label: 'Unpublish', Icon: EyeOff, onClick: () => handleBulkStatus(false) },
          { label: 'Delete', Icon: Trash2, tone: 'danger', onClick: handleBulkDelete },
        ]}
      />

      {c.filtered.length === 0 ? (
        <EmptyState
          Icon={Quote}
          title={c.isFiltered ? 'No reviews match those filters' : 'No client reviews yet'}
          message={
            c.isFiltered
              ? 'Try a different search term or status filter.'
              : 'Add your first verified client review to build social proof on the website.'
          }
          actionLabel={c.isFiltered ? 'Clear filters' : '+ Add New Review'}
          onAction={c.isFiltered ? c.resetFilters : openAdd}
        />
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs mb-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-sans">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 font-display font-bold text-slate-900 uppercase text-[11px]">
                  <th className="p-4 w-10">
                    <Checkbox checked={c.allOnPageSelected} onChange={c.toggleSelectAllOnPage} label="Select all on page" />
                  </th>
                  <th className="p-4">Reviewer / Client</th>
                  <th className="p-4">Program Track</th>
                  <th className="p-4">Rating</th>
                  <th className="p-4 max-w-xs">Review Content</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {c.paged.map(item => {
                  const isChecked = c.selected.includes(item.id)
                  const isActive = item.active !== false

                  return (
                    <tr key={item.id} className={`hover:bg-slate-50/80 transition-colors ${isChecked ? 'bg-blue-50/40' : ''}`}>
                      <td className="p-4">
                        <Checkbox checked={isChecked} onChange={() => c.toggleSelect(item.id)} />
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80'}
                            alt={item.name}
                            className="w-10 h-10 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80' }}
                          />
                          <div>
                            <div className="font-bold text-slate-900 font-display text-sm">{item.name}</div>
                            <div className="text-[11px] text-slate-500">{item.role}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60 font-semibold font-display text-[11px]">
                          {item.course || 'AI & Machine Learning'}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-0.5 text-amber-500 font-bold">
                          {[...Array(Number(item.rating) || 5)].map((_, i) => (
                            <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                      </td>
                      <td className="p-4 max-w-xs">
                        <p className="line-clamp-2 text-slate-600 italic">"{item.text}"</p>
                      </td>
                      <td className="p-4 text-center">
                        <StatusPill active={isActive} labels={['Published', 'Draft']} onClick={() => handleToggleActive(item)} />
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleToggleActive(item)}
                            title={isActive ? 'Unpublish / Set Draft' : 'Publish to Live Site'}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                          >
                            {isActive ? <EyeOff size={15} /> : <Eye size={15} />}
                          </button>
                          <button
                            onClick={() => openEdit(item)}
                            title="Edit Review"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                          >
                            <Edit2 size={15} />
                          </button>
                          <button
                            onClick={() => handleDuplicate(item)}
                            title="Duplicate Review"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-cyan-600 hover:bg-cyan-50 transition-colors cursor-pointer"
                          >
                            <Copy size={15} />
                          </button>
                          <button
                            onClick={() => handleDeleteOne(item)}
                            title="Delete Review"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <Pagination page={c.page} pageCount={c.pageCount} total={c.filtered.length} pageSize={c.pageSize} onPage={c.setPage} />
        </div>
      )}

      {/* Add / Edit Review Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit Review: ${editing.name}` : 'Add New Client Review'}
      >
        <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
          <Field label="Client / Reviewer Full Name *" error={errors.name}>
            <TextInput
              value={form.name}
              onChange={e => set('name', e.target.value)}
              placeholder="e.g. Priya Sharma"
            />
          </Field>

          <Field label="Role & Company Title *" error={errors.role}>
            <TextInput
              value={form.role}
              onChange={e => set('role', e.target.value)}
              placeholder="e.g. Senior Data Scientist at Enterprise Client"
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Associated Program Track *">
              <TextInput
                value={form.course}
                onChange={e => set('course', e.target.value)}
                placeholder="e.g. AI & Machine Learning"
              />
            </Field>

            <Field label="Star Rating">
              <SelectInput
                value={form.rating}
                onChange={e => set('rating', Number(e.target.value))}
                options={RATING_OPTIONS}
              />
            </Field>
          </div>

          <Field label="Review Content / Quote *" error={errors.text}>
            <TextArea
              rows={4}
              value={form.text}
              onChange={e => set('text', e.target.value)}
              placeholder="Enter full testimonial text..."
            />
          </Field>

          <Field label="Client Avatar Image">
            <ImagePicker
              value={form.image}
              onChange={url => set('image', url)}
              placeholder="https://images.unsplash.com/..."
            />
          </Field>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <Toggle
              checked={form.active}
              onChange={val => set('active', val)}
              label="Publish on website immediately"
            />

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-md cursor-pointer"
              >
                {editing ? 'Save Changes' : 'Create Review'}
              </button>
            </div>
          </div>
        </form>
      </Modal>

      {/* Confirmation Dialog */}
      {confirm && (
        <ConfirmDialog
          open={true}
          onCancel={() => setConfirm(null)}
          title={confirm.title}
          message={confirm.message}
          confirmLabel={confirm.confirmLabel}
          tone="danger"
          onConfirm={() => {
            confirm.onConfirm()
            setConfirm(null)
          }}
        />
      )}
    </div>
  )
}
