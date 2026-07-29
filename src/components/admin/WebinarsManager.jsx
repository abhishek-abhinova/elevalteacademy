import { useState } from 'react'
import { toast } from 'react-toastify'
import {
  Plus, Edit2, Trash2, Copy, Download, Video, Eye, EyeOff,
  RotateCcw, Calendar, UserCheck,
} from 'lucide-react'
import {
  addWebinar, updateWebinar, deleteWebinar, duplicateWebinar,
  bulkDelete, bulkSetActive, resetResource, WEBINAR_STATUSES,
} from '../../lib/store'
import {
  Modal, ConfirmDialog, Field, TextInput, TextArea, SelectInput, TagInput,
  ImagePicker, Toolbar, BulkBar, StatusPill, EmptyState, Pagination,
  PageHeader, Checkbox, Toggle, downloadCSV,
} from './ui'
import { useCollection, SORT_OPTIONS } from './useCollection'

const emptyForm = {
  title: '', category: '', speaker: 'ElevAIte Faculty', duration: '60 mins',
  date: '', status: 'Upcoming', summary: '', topics: [],
  registrationUrl: '', recordingUrl: '', image: '/blog_genai.jpg', active: true,
}

const statusStyles = {
  'Live Registration': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Upcoming': 'bg-amber-50 text-amber-700 border-amber-200',
  'On-Demand': 'bg-blue-50 text-blue-700 border-blue-200',
  'Archived': 'bg-slate-100 text-slate-500 border-slate-200',
}

export default function WebinarsManager({ webinars, onChanged }) {
  const c = useCollection(webinars, { searchKeys: ['title', 'category', 'speaker', 'summary', 'topics'], pageSize: 8 })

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

  const openEdit = webinar => {
    setEditing(webinar)
    setForm({
      ...emptyForm,
      ...webinar,
      topics: Array.isArray(webinar.topics) ? webinar.topics : [],
      active: webinar.active !== false,
    })
    setErrors({})
    setModalOpen(true)
  }

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Give the webinar a title.'
    else if (webinars.some(x => x.title.trim().toLowerCase() === form.title.trim().toLowerCase() && x.id !== editing?.id))
      e.title = 'Another webinar already uses this title.'
    if (!form.category.trim()) e.category = 'Category is required.'
    if (!form.speaker.trim()) e.speaker = 'Add at least one speaker.'
    if (!form.date.trim()) e.date = 'Add a schedule label, e.g. "Upcoming • Thu, 4:00 PM IST".'
    if (!form.summary.trim()) e.summary = 'Write a short summary for the session card.'
    if (form.registrationUrl && !/^https?:\/\//i.test(form.registrationUrl))
      e.registrationUrl = 'Enter a full URL starting with http:// or https://'
    if (form.recordingUrl && !/^https?:\/\//i.test(form.recordingUrl))
      e.recordingUrl = 'Enter a full URL starting with http:// or https://'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSave = e => {
    e.preventDefault()
    if (!validate()) return

    const payload = {
      title: form.title.trim(),
      category: form.category.trim(),
      speaker: form.speaker.trim(),
      duration: form.duration.trim(),
      date: form.date.trim(),
      status: form.status,
      summary: form.summary.trim(),
      topics: form.topics,
      registrationUrl: form.registrationUrl.trim(),
      recordingUrl: form.recordingUrl.trim(),
      image: form.image,
      active: form.active,
    }

    const result = editing ? updateWebinar(editing.id, payload) : addWebinar(payload)
    if (!result.ok) { toast.error(result.error); return }

    toast.success(editing ? `Webinar "${payload.title}" updated.` : `Webinar "${payload.title}" published.`)
    setModalOpen(false)
    onChanged()
  }

  const run = (result, message) => {
    if (!result.ok) { toast.error(result.error); return }
    toast.success(message)
    onChanged()
  }

  const askDelete = webinar => setConfirm({
    title: `Delete "${webinar.title}"?`,
    message: 'This removes the webinar from the resources page and cannot be undone.',
    confirmLabel: 'Delete webinar',
    onConfirm: () => { run(deleteWebinar(webinar.id), `Deleted "${webinar.title}".`); setConfirm(null) },
  })

  const askBulkDelete = () => setConfirm({
    title: `Delete ${c.selected.length} webinars?`,
    message: 'All selected webinars will be removed from the website. This cannot be undone.',
    confirmLabel: `Delete ${c.selected.length}`,
    onConfirm: () => {
      run(bulkDelete('webinars', c.selected), `Deleted ${c.selected.length} webinars.`)
      c.setSelected([]); setConfirm(null)
    },
  })

  const askReset = () => setConfirm({
    title: 'Restore default webinars?',
    message: 'Every webinar you have added or edited will be discarded and the original sessions restored.',
    confirmLabel: 'Restore defaults',
    tone: 'warning',
    onConfirm: () => { run(resetResource('webinars'), 'Default webinars restored.'); setConfirm(null) },
  })

  const handleExport = () => {
    downloadCSV(`elevaite_webinars_${Date.now()}.csv`, c.filtered, [
      { label: 'ID', get: r => r.id },
      { label: 'Title', get: r => r.title },
      { label: 'Category', get: r => r.category },
      { label: 'Speaker', get: r => r.speaker },
      { label: 'Duration', get: r => r.duration },
      { label: 'Schedule', get: r => r.date },
      { label: 'Session status', get: r => r.status },
      { label: 'Topics', get: r => (r.topics || []).join(' | ') },
      { label: 'Registration URL', get: r => r.registrationUrl },
      { label: 'Visibility', get: r => (r.active !== false ? 'Published' : 'Draft') },
    ])
    toast.success(`Exported ${c.filtered.length} webinars to CSV.`)
  }

  return (
    <div>
      <PageHeader
        title={`Manage Webinars (${webinars.length})`}
        subtitle="Schedule live sessions, publish on-demand recordings and manage speakers"
      >
        <button onClick={handleExport} className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold font-display hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer">
          <Download size={13} className="text-blue-600" />Export CSV
        </button>

        <button onClick={openAdd} className="px-4 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs font-display shadow-md hover:bg-blue-700 transition-colors flex items-center gap-2 cursor-pointer">
          <Plus size={16} />Add New Webinar
        </button>
      </PageHeader>

      <Toolbar
        search={c.search}
        onSearch={c.setSearch}
        placeholder="Search by title, speaker, category or topic…"
        filters={[
          { key: 'cat', label: 'Category', value: c.category, onChange: c.setCategory, options: c.categories.map(x => ({ value: x, label: x === 'All' ? 'All categories' : x })) },
          { key: 'status', label: 'Status', value: c.status, onChange: c.setStatus, options: [
            { value: 'All', label: 'All statuses' },
            { value: 'Published', label: 'Published' },
            { value: 'Draft', label: 'Draft' },
            ...WEBINAR_STATUSES.map(s => ({ value: s, label: s })),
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
          { label: 'Publish', Icon: Eye, onClick: () => { run(bulkSetActive('webinars', c.selected, true), `Published ${c.selected.length} webinars.`); c.setSelected([]) } },
          { label: 'Unpublish', Icon: EyeOff, onClick: () => { run(bulkSetActive('webinars', c.selected, false), `Unpublished ${c.selected.length} webinars.`); c.setSelected([]) } },
          { label: 'Delete', Icon: Trash2, tone: 'danger', onClick: askBulkDelete },
        ]}
      />

      {c.filtered.length === 0 ? (
        <EmptyState
          Icon={Video}
          title={c.isFiltered ? 'No webinars match those filters' : 'No webinars yet'}
          message={c.isFiltered ? 'Try a different search term, category or status.' : 'Schedule your first live session or upload an on-demand recording.'}
          actionLabel={c.isFiltered ? 'Clear filters' : '+ Add New Webinar'}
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
                    <th className="p-4">Session</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Speaker</th>
                    <th className="p-4">Schedule</th>
                    <th className="p-4">Session Type</th>
                    <th className="p-4">Visibility</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {c.paged.map(webinar => (
                    <tr key={webinar.id} className={`hover:bg-slate-50/60 transition-colors ${c.selected.includes(webinar.id) ? 'bg-blue-50/40' : ''}`}>
                      <td className="p-4">
                        <Checkbox checked={c.selected.includes(webinar.id)} onChange={() => c.toggleSelect(webinar.id)} label={`Select ${webinar.title}`} />
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          {webinar.image
                            ? <img src={webinar.image} alt="" className="w-12 h-9 rounded-lg object-cover border border-slate-200 flex-shrink-0" />
                            : <div className="w-12 h-9 rounded-lg bg-slate-100 border border-slate-200 flex-shrink-0" />}
                          <div className="min-w-0">
                            <div className="font-bold font-display text-slate-900 truncate max-w-[240px]">{webinar.title}</div>
                            <div className="text-slate-400 text-[11px] truncate max-w-[240px]">
                              {webinar.duration} · {(webinar.topics || []).length} topics
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4"><span className="px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-700 font-bold whitespace-nowrap">{webinar.category}</span></td>
                      <td className="p-4">
                        <div className="flex items-center gap-1.5 text-slate-700 max-w-[160px]">
                          <UserCheck size={12} className="text-blue-600 flex-shrink-0" />
                          <span className="truncate">{webinar.speaker}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1.5 text-slate-500 max-w-[180px]">
                          <Calendar size={12} className="text-cyan-500 flex-shrink-0" />
                          <span className="truncate">{webinar.date}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold font-display border whitespace-nowrap ${statusStyles[webinar.status] || statusStyles.Archived}`}>
                          {webinar.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <StatusPill
                          active={webinar.active !== false}
                          labels={['Live', 'Hidden']}
                          onClick={() => run(updateWebinar(webinar.id, { active: webinar.active === false }), webinar.active === false ? `"${webinar.title}" is now live.` : `"${webinar.title}" hidden from the site.`)}
                        />
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button onClick={() => openEdit(webinar)} title="Edit webinar" className="p-2 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 transition-colors cursor-pointer">
                            <Edit2 size={14} />
                          </button>
                          <button onClick={() => run(duplicateWebinar(webinar.id), `Duplicated "${webinar.title}".`)} title="Duplicate webinar" className="p-2 rounded-lg bg-slate-100 hover:bg-cyan-50 text-slate-600 hover:text-cyan-600 transition-colors cursor-pointer">
                            <Copy size={14} />
                          </button>
                          <button onClick={() => askDelete(webinar)} title="Delete webinar" className="p-2 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 transition-colors cursor-pointer">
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

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Webinar Session' : 'Schedule New Webinar'}
        subtitle={editing ? `Editing "${editing.title}"` : 'Published webinars appear on the resources page immediately'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <Field label="Webinar Title" required error={errors.title}>
            <TextInput value={form.title} onChange={e => set('title', e.target.value)} error={errors.title} placeholder="e.g. Architecting Enterprise RAG & LLM Agents at Scale" />
          </Field>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Category" required error={errors.category}>
              <TextInput value={form.category} onChange={e => set('category', e.target.value)} error={errors.category} list="webinar-categories" placeholder="Generative AI" />
              <datalist id="webinar-categories">
                {c.categories.filter(x => x !== 'All').map(x => <option key={x} value={x} />)}
              </datalist>
            </Field>
            <Field label="Speaker(s)" required error={errors.speaker}>
              <TextInput value={form.speaker} onChange={e => set('speaker', e.target.value)} error={errors.speaker} placeholder="e.g. Mitu Arora & Senior AI Architects" />
            </Field>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="Duration">
              <TextInput value={form.duration} onChange={e => set('duration', e.target.value)} placeholder="60 mins" />
            </Field>
            <Field label="Session type">
              <SelectInput value={form.status} onChange={e => set('status', e.target.value)} options={WEBINAR_STATUSES} />
            </Field>
            <Field label="Schedule label" required error={errors.date} hint="Free text shown on the card.">
              <TextInput value={form.date} onChange={e => set('date', e.target.value)} error={errors.date} placeholder="Upcoming • Thu, 4:00 PM IST" />
            </Field>
          </div>

          <Field label="Summary" required error={errors.summary} hint="Shown on the webinar card — a sentence or two.">
            <TextArea rows={3} value={form.summary} onChange={e => set('summary', e.target.value)} error={errors.summary} />
          </Field>

          <Field label="Agenda topics" hint="Listed in the session detail dialog.">
            <TagInput value={form.topics} onChange={v => set('topics', v)} placeholder="RAG pipelines, Vector DB benchmarks…" />
          </Field>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Registration URL" error={errors.registrationUrl} hint="For live sessions.">
              <TextInput value={form.registrationUrl} onChange={e => set('registrationUrl', e.target.value)} error={errors.registrationUrl} placeholder="https://…" />
            </Field>
            <Field label="Recording URL" error={errors.recordingUrl} hint="For on-demand sessions.">
              <TextInput value={form.recordingUrl} onChange={e => set('recordingUrl', e.target.value)} error={errors.recordingUrl} placeholder="https://…" />
            </Field>
          </div>

          <Field label="Cover image">
            <ImagePicker value={form.image} onChange={v => set('image', v)} onError={msg => toast.error(msg)} />
          </Field>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
            <Toggle
              checked={form.active}
              onChange={v => set('active', v)}
              label="Publish on the website"
              hint={form.active ? 'Visible on the resources page.' : 'Hidden from the site.'}
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2.5 rounded-xl text-xs font-bold font-display text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold font-display hover:bg-blue-700 cursor-pointer shadow-md transition-colors">
              {editing ? 'Save Changes' : 'Publish Webinar'}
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
