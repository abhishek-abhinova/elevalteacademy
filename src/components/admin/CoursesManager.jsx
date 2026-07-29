import { useState } from 'react'
import { toast } from 'react-toastify'
import { Plus, Edit2, Trash2, Copy, Download, BookOpen, Eye, EyeOff, RotateCcw, HelpCircle } from 'lucide-react'
import {
  addCourse, updateCourse, deleteCourse, duplicateCourse,
  bulkDelete, bulkSetActive, resetResource,
} from '../../lib/store'
import {
  Modal, ConfirmDialog, Field, TextInput, TextArea, SelectInput, TagInput,
  ImagePicker, Toolbar, BulkBar, StatusPill, EmptyState, Pagination,
  PageHeader, Checkbox, Toggle, downloadCSV,
} from './ui'
import { useCollection, SORT_OPTIONS } from './useCollection'

const LEVELS = ['Beginner', 'Intermediate', 'Advanced']
const GRADIENTS = [
  { value: 'from-blue-600 to-cyan-500', label: 'Blue → Cyan' },
  { value: 'from-purple-600 to-blue-500', label: 'Purple → Blue' },
  { value: 'from-cyan-500 to-teal-500', label: 'Cyan → Teal' },
  { value: 'from-orange-500 to-pink-500', label: 'Orange → Pink' },
  { value: 'from-red-500 to-orange-500', label: 'Red → Orange' },
  { value: 'from-green-500 to-cyan-500', label: 'Green → Cyan' },
]

const emptyForm = {
  title: '', category: '', duration: '6 Months', level: 'Intermediate',
  badge: '', skills: [], description: '', image: '',
  color: 'from-blue-600 to-cyan-500', active: true,
  faqs: [],
}

export default function CoursesManager({ courses, onChanged }) {
  const c = useCollection(courses, { searchKeys: ['title', 'category', 'skills', 'description'], pageSize: 8 })

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [confirm, setConfirm] = useState(null)

  const set = (key, value) => {
    setForm(f => ({ ...f, [key]: value }))
    setErrors(e => ({ ...e, [key]: undefined }))
  }

  const addFaq = () => {
    setForm(f => ({
      ...f,
      faqs: [...(f.faqs || []), { question: '', answer: '' }]
    }))
  }

  const updateFaq = (index, field, value) => {
    setForm(f => {
      const next = [...(f.faqs || [])]
      next[index] = { ...next[index], [field]: value }
      return { ...f, faqs: next }
    })
  }

  const removeFaq = (index) => {
    setForm(f => ({
      ...f,
      faqs: (f.faqs || []).filter((_, i) => i !== index)
    }))
  }

  const openAdd = () => {
    setEditing(null)
    setForm(emptyForm)
    setErrors({})
    setModalOpen(true)
  }

  const openEdit = course => {
    setEditing(course)
    setForm({
      ...emptyForm,
      ...course,
      skills: Array.isArray(course.skills)
        ? course.skills
        : String(course.skills || '').split(',').map(s => s.trim()).filter(Boolean),
      active: course.active !== false,
      faqs: Array.isArray(course.faqs) ? course.faqs : [],
    })
    setErrors({})
    setModalOpen(true)
  }

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Give the course a title.'
    else if (
      courses.some(x => x.title.trim().toLowerCase() === form.title.trim().toLowerCase() && x.id !== editing?.id)
    ) e.title = 'Another course already uses this title.'
    if (!form.category.trim()) e.category = 'Category is required.'
    if (!form.duration.trim()) e.duration = 'Duration is required.'
    if (form.skills.length === 0) e.skills = 'Add at least one skill.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSave = e => {
    e.preventDefault()
    if (!validate()) return

    const payload = {
      title: form.title.trim(),
      category: form.category.trim(),
      duration: form.duration.trim(),
      level: form.level,
      badge: form.badge.trim(),
      skills: form.skills,
      description: form.description.trim(),
      image: form.image,
      color: form.color,
      active: form.active,
      faqs: (form.faqs || []).filter(f => f.question?.trim() || f.answer?.trim()),
    }

    const result = editing ? updateCourse(editing.id, payload) : addCourse(payload)
    if (!result.ok) { toast.error(result.error); return }

    toast.success(editing ? `Course "${payload.title}" updated.` : `Course "${payload.title}" added to the website.`)
    setModalOpen(false)
    onChanged()
  }

  const run = (result, message) => {
    if (!result.ok) { toast.error(result.error); return }
    toast.success(message)
    onChanged()
  }

  const askDelete = course => setConfirm({
    title: `Delete "${course.title}"?`,
    message: 'This removes the course from the live website and cannot be undone.',
    confirmLabel: 'Delete course',
    onConfirm: () => { run(deleteCourse(course.id), `Deleted "${course.title}".`); setConfirm(null) },
  })

  const askBulkDelete = () => setConfirm({
    title: `Delete ${c.selected.length} courses?`,
    message: 'All selected courses will be removed from the live website. This cannot be undone.',
    confirmLabel: `Delete ${c.selected.length}`,
    onConfirm: () => {
      run(bulkDelete('courses', c.selected), `Deleted ${c.selected.length} courses.`)
      c.setSelected([]); setConfirm(null)
    },
  })

  const askReset = () => setConfirm({
    title: 'Restore default courses?',
    message: 'Every course you have added or edited will be discarded and the original catalogue restored.',
    confirmLabel: 'Restore defaults',
    tone: 'warning',
    onConfirm: () => { run(resetResource('courses'), 'Default course catalogue restored.'); setConfirm(null) },
  })

  const handleExport = () => {
    downloadCSV(`elevaite_courses_${Date.now()}.csv`, c.filtered, [
      { label: 'ID', get: r => r.id },
      { label: 'Title', get: r => r.title },
      { label: 'Slug', get: r => r.slug },
      { label: 'Category', get: r => r.category },
      { label: 'Duration', get: r => r.duration },
      { label: 'Level', get: r => r.level },
      { label: 'Badge', get: r => r.badge },
      { label: 'Skills', get: r => (r.skills || []).join(' | ') },
      { label: 'Status', get: r => (r.active !== false ? 'Published' : 'Draft') },
    ])
    toast.success(`Exported ${c.filtered.length} courses to CSV.`)
  }

  return (
    <div>
      <PageHeader
        title={`Manage Courses (${courses.length})`}
        subtitle="Add, edit, duplicate or unpublish the programs shown across the website"
      >
        <button onClick={handleExport} className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold font-display hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer">
          <Download size={13} className="text-blue-600" />Export CSV
        </button>

        <button onClick={openAdd} className="px-4 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs font-display shadow-md hover:bg-blue-700 transition-colors flex items-center gap-2 cursor-pointer">
          <Plus size={16} />Add New Course
        </button>
      </PageHeader>

      <Toolbar
        search={c.search}
        onSearch={c.setSearch}
        placeholder="Search by title, category, skill or description…"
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
          { label: 'Publish', Icon: Eye, onClick: () => { run(bulkSetActive('courses', c.selected, true), `Published ${c.selected.length} courses.`); c.setSelected([]) } },
          { label: 'Unpublish', Icon: EyeOff, onClick: () => { run(bulkSetActive('courses', c.selected, false), `Unpublished ${c.selected.length} courses.`); c.setSelected([]) } },
          { label: 'Delete', Icon: Trash2, tone: 'danger', onClick: askBulkDelete },
        ]}
      />

      {c.filtered.length === 0 ? (
        <EmptyState
          Icon={BookOpen}
          title={c.isFiltered ? 'No courses match those filters' : 'No courses yet'}
          message={c.isFiltered ? 'Try a different search term, category or status.' : 'Add your first executive masterclass to publish it on the website.'}
          actionLabel={c.isFiltered ? 'Clear filters' : '+ Add New Course'}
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
                    <th className="p-4">Course</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Duration / Level</th>
                    <th className="p-4">Skills</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {c.paged.map(course => (
                    <tr key={course.id} className={`hover:bg-slate-50/60 transition-colors ${c.selected.includes(course.id) ? 'bg-blue-50/40' : ''}`}>
                      <td className="p-4">
                        <Checkbox checked={c.selected.includes(course.id)} onChange={() => c.toggleSelect(course.id)} label={`Select ${course.title}`} />
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          {course.image
                            ? <img src={course.image} alt="" className="w-12 h-9 rounded-lg object-cover border border-slate-200 flex-shrink-0" />
                            : <div className="w-12 h-9 rounded-lg bg-slate-100 border border-slate-200 flex-shrink-0" />}
                          <div className="min-w-0">
                            <div className="font-bold font-display text-slate-900 truncate max-w-[240px]">{course.title}</div>
                            <div className="text-slate-400 text-[11px] font-mono truncate max-w-[240px]">/{course.slug}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4"><span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold whitespace-nowrap">{course.category}</span></td>
                      <td className="p-4 whitespace-nowrap">
                        <div className="text-slate-900">{course.duration}</div>
                        <div className="text-slate-400 text-[11px]">{course.level}</div>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-wrap gap-1 max-w-[200px]">
                          {(course.skills || []).slice(0, 3).map(s => (
                            <span key={s} className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-medium">{s}</span>
                          ))}
                          {(course.skills || []).length > 3 && (
                            <span className="px-1.5 py-0.5 text-[10px] text-slate-400 font-bold">+{course.skills.length - 3}</span>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <StatusPill
                          active={course.active !== false}
                          labels={['Active', 'Draft']}
                          onClick={() => run(updateCourse(course.id, { active: course.active === false }), course.active === false ? `"${course.title}" is now live.` : `"${course.title}" moved to drafts.`)}
                        />
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button onClick={() => openEdit(course)} title="Edit course" className="p-2 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 transition-colors cursor-pointer">
                            <Edit2 size={14} />
                          </button>
                          <button onClick={() => run(duplicateCourse(course.id), `Duplicated "${course.title}".`)} title="Duplicate course" className="p-2 rounded-lg bg-slate-100 hover:bg-cyan-50 text-slate-600 hover:text-cyan-600 transition-colors cursor-pointer">
                            <Copy size={14} />
                          </button>
                          <button onClick={() => askDelete(course)} title="Delete course" className="p-2 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 transition-colors cursor-pointer">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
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
        title={editing ? 'Edit Course Masterclass' : 'Add New Executive Masterclass'}
        subtitle={editing ? `Editing "${editing.title}"` : 'Published courses appear on the website immediately'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <Field label="Course Title" required error={errors.title}>
            <TextInput value={form.title} onChange={e => set('title', e.target.value)} error={errors.title} placeholder="e.g. LLM Fine-Tuning & MLOps" />
          </Field>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Category" required error={errors.category}>
              <TextInput value={form.category} onChange={e => set('category', e.target.value)} error={errors.category} list="course-categories" placeholder="e.g. Generative AI" />
              <datalist id="course-categories">
                {c.categories.filter(x => x !== 'All').map(x => <option key={x} value={x} />)}
              </datalist>
            </Field>
            <Field label="Badge" hint="Leave blank for no badge.">
              <TextInput value={form.badge} onChange={e => set('badge', e.target.value)} placeholder="e.g. Most Popular" />
            </Field>
          </div>

          <Field label="Duration" required error={errors.duration}>
            <TextInput value={form.duration} onChange={e => set('duration', e.target.value)} error={errors.duration} placeholder="6 Months" />
          </Field>


          <Field label="Key Skills" required error={errors.skills}>
            <TagInput value={form.skills} onChange={v => set('skills', v)} placeholder="Python, PyTorch, RAG…" error={errors.skills} />
          </Field>

          <Field label="Description">
            <TextArea rows={4} value={form.description} onChange={e => set('description', e.target.value)} placeholder="What the program covers, who it is for, outcomes…" />
          </Field>

          {/* Program FAQs Manager */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50/90 via-cyan-50/70 to-slate-50 border border-blue-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-bold text-slate-900 font-display">
                  Program FAQs ({(form.faqs || []).length} Added)
                </span>
              </div>
              <button
                type="button"
                onClick={addFaq}
                className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold font-display cursor-pointer transition-colors flex items-center gap-1 shadow-2xs"
              >
                <Plus size={13} /> Add FAQ
              </button>
            </div>

            <p className="text-[11px] text-slate-500 font-sans">
              Add course-specific FAQs displayed inside the program details popup modal on the website.
            </p>

            {(form.faqs || []).length === 0 ? (
              <p className="text-[11px] text-slate-400 italic p-3 bg-white/70 rounded-xl border border-dashed border-slate-200 text-center font-sans">
                No custom FAQs added yet. Standard executive FAQs will render on the popup modal.
              </p>
            ) : (
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {(form.faqs || []).map((faq, idx) => (
                  <div key={idx} className="p-3 bg-white rounded-xl border border-slate-200/90 shadow-2xs space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold text-blue-600 uppercase font-mono">FAQ #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeFaq(idx)}
                        className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Remove FAQ"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                    <TextInput
                      value={faq.question}
                      onChange={e => updateFaq(idx, 'question', e.target.value)}
                      placeholder="e.g. What is the batch schedule and weekend format?"
                    />
                    <TextArea
                      rows={2}
                      value={faq.answer}
                      onChange={e => updateFaq(idx, 'answer', e.target.value)}
                      placeholder="e.g. Live 1-on-1 weekend sessions with 24/7 cloud labs access."
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <Field label="Cover image">
            <ImagePicker value={form.image} onChange={v => set('image', v)} onError={msg => toast.error(msg)} />
          </Field>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
            <Toggle
              checked={form.active}
              onChange={v => set('active', v)}
              label="Publish on the website"
              hint={form.active ? 'Visible to visitors right away.' : 'Saved as a draft — hidden from the site.'}
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2.5 rounded-xl text-xs font-bold font-display text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold font-display hover:bg-blue-700 cursor-pointer shadow-md transition-colors">
              {editing ? 'Save Changes' : 'Add Course'}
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
