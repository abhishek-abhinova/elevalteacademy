import { useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import {
  Trash2, Download, GraduationCap, Mail, Phone, Eye,
  Search as SearchIcon, Building2, MapPin, Target,
} from 'lucide-react'
import {
  updateEnrollment, updateEnrollmentStatus, deleteEnrollment,
  bulkDelete, bulkSetEnrollmentStatus, ENROLLMENT_STATUSES,
} from '../../lib/store'
import {
  Modal, ConfirmDialog, Field, TextArea, SelectInput,
  BulkBar, EmptyState, Pagination, PageHeader, Checkbox, downloadCSV,
} from './ui'

const PAGE_SIZE = 10

const statusStyles = {
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
  Confirmed: 'bg-blue-50 text-blue-700 border-blue-200',
  Enrolled: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
}

export default function EnrollmentsManager({ enrollments, onChanged }) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [courseFilter, setCourseFilter] = useState('All')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState([])

  const [viewing, setViewing] = useState(null)
  const [note, setNote] = useState('')
  const [confirm, setConfirm] = useState(null)

  const counts = useMemo(() => {
    const base = { All: enrollments.length }
    ENROLLMENT_STATUSES.forEach(s => { base[s] = enrollments.filter(e => e.status === s).length })
    return base
  }, [enrollments])

  const courseOptions = useMemo(
    () => ['All', ...Array.from(new Set(enrollments.map(e => e.course).filter(Boolean))).sort()],
    [enrollments]
  )

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return enrollments.filter(e => {
      const matchesSearch = term === '' ||
        ['name', 'email', 'phone', 'company', 'city', 'course', 'reference', 'goals']
          .some(k => String(e[k] ?? '').toLowerCase().includes(term))
      const matchesStatus = statusFilter === 'All' || e.status === statusFilter
      const matchesCourse = courseFilter === 'All' || e.course === courseFilter
      return matchesSearch && matchesStatus && matchesCourse
    })
  }, [enrollments, search, statusFilter, courseFilter])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, pageCount)
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const allOnPageSelected = paged.length > 0 && paged.every(e => selected.includes(e.id))
  const toggleSelect = id => setSelected(p => (p.includes(id) ? p.filter(s => s !== id) : [...p, id]))
  const toggleSelectAllOnPage = () =>
    setSelected(p => (allOnPageSelected
      ? p.filter(id => !paged.some(e => e.id === id))
      : [...new Set([...p, ...paged.map(e => e.id)])]))

  const run = (result, message) => {
    if (!result.ok) { toast.error(result.error); return }
    toast.success(message)
    onChanged()
  }

  const openView = enrollment => {
    setViewing(enrollment)
    setNote(enrollment.admin_note || '')
  }

  const saveNote = () => {
    run(updateEnrollment(viewing.id, { admin_note: note }), 'Internal note saved.')
    setViewing(v => ({ ...v, admin_note: note }))
  }

  const askDelete = enrollment => setConfirm({
    title: `Delete application from ${enrollment.name}?`,
    message: `Reference ${enrollment.reference} will be permanently removed. This cannot be undone.`,
    confirmLabel: 'Delete application',
    onConfirm: () => {
      run(deleteEnrollment(enrollment.id), 'Application deleted.')
      if (viewing?.id === enrollment.id) setViewing(null)
      setConfirm(null)
    },
  })

  const askBulkDelete = () => setConfirm({
    title: `Delete ${selected.length} applications?`,
    message: 'All selected enrollment applications will be permanently removed. This cannot be undone.',
    confirmLabel: `Delete ${selected.length}`,
    onConfirm: () => {
      run(bulkDelete('enrollments', selected), `Deleted ${selected.length} applications.`)
      setSelected([]); setConfirm(null)
    },
  })

  const handleExport = () => {
    downloadCSV(`elevaite_enrollments_${Date.now()}.csv`, filtered, [
      { label: 'Reference', get: r => r.reference },
      { label: 'Name', get: r => r.name },
      { label: 'Email', get: r => r.email },
      { label: 'Phone', get: r => r.phone },
      { label: 'Program', get: r => r.course },
      { label: 'Experience', get: r => r.experience },
      { label: 'Preferred batch', get: r => r.batch },
      { label: 'Company', get: r => r.company },
      { label: 'City', get: r => r.city },
      { label: 'Goals', get: r => r.goals },
      { label: 'Status', get: r => r.status },
      { label: 'Internal note', get: r => r.admin_note },
      { label: 'Applied', get: r => r.created_at },
    ])
    toast.success(`Exported ${filtered.length} applications to CSV.`)
  }

  const isFiltered = search !== '' || statusFilter !== 'All' || courseFilter !== 'All'
  const clearFilters = () => { setSearch(''); setStatusFilter('All'); setCourseFilter('All') }

  return (
    <div>
      <PageHeader
        title={`Course Enrollments (${enrollments.length})`}
        subtitle="Applications submitted from the Enroll Now form on the website"
      >
        <button onClick={handleExport} className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold font-display hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer">
          <Download size={13} className="text-blue-600" />Export CSV
        </button>
      </PageHeader>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
          {['All', ...ENROLLMENT_STATUSES].map(s => (
            <button
              key={s}
              onClick={() => { setStatusFilter(s); setPage(1) }}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold font-display transition-colors cursor-pointer ${
                statusFilter === s ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              {s} ({counts[s] ?? 0})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={courseFilter}
            onChange={e => { setCourseFilter(e.target.value); setPage(1) }}
            aria-label="Filter by program"
            className="px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold font-display text-slate-700 cursor-pointer focus:outline-none focus:border-blue-500 max-w-[190px]"
          >
            {courseOptions.map(c => <option key={c} value={c}>{c === 'All' ? 'All programs' : c}</option>)}
          </select>

          <div className="relative flex-1 md:w-64">
            <SearchIcon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-blue-600 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1) }}
              placeholder="Search name, email, reference…"
              className="w-full pl-10 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 font-sans focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>
      </div>

      <BulkBar
        count={selected.length}
        onClear={() => setSelected([])}
        actions={[
          ...ENROLLMENT_STATUSES.map(s => ({
            label: `Mark ${s}`,
            onClick: () => { run(bulkSetEnrollmentStatus(selected, s), `Marked ${selected.length} as ${s}.`); setSelected([]) },
          })),
          { label: 'Delete', Icon: Trash2, tone: 'danger', onClick: askBulkDelete },
        ]}
      />

      {filtered.length === 0 ? (
        <EmptyState
          Icon={GraduationCap}
          title={isFiltered ? 'No applications match those filters' : 'No enrollment applications yet'}
          message={isFiltered
            ? 'Try a different search term, status or program.'
            : 'When a visitor submits the Enroll Now form on a course, their application appears here.'}
          actionLabel={isFiltered ? 'Clear filters' : undefined}
          onAction={clearFilters}
        />
      ) : (
        <>
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans text-slate-700">
                <thead className="bg-slate-50 border-b border-slate-200 font-display font-bold text-slate-900 text-[11px] uppercase">
                  <tr>
                    <th className="p-4 w-10">
                      <Checkbox checked={allOnPageSelected} onChange={toggleSelectAllOnPage} label="Select all on page" />
                    </th>
                    <th className="p-4">Applicant</th>
                    <th className="p-4">Contact</th>
                    <th className="p-4">Program</th>
                    <th className="p-4">Experience / Batch</th>
                    <th className="p-4">Applied</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paged.map(item => (
                    <tr key={item.id} className={`hover:bg-slate-50/60 transition-colors ${selected.includes(item.id) ? 'bg-blue-50/40' : ''}`}>
                      <td className="p-4">
                        <Checkbox checked={selected.includes(item.id)} onChange={() => toggleSelect(item.id)} label={`Select ${item.name}`} />
                      </td>
                      <td className="p-4">
                        <button onClick={() => openView(item)} className="font-bold font-display text-slate-900 hover:text-blue-600 transition-colors cursor-pointer text-left">
                          {item.name}
                        </button>
                        <div className="text-slate-400 text-[11px] font-mono">{item.reference}</div>
                      </td>
                      <td className="p-4">
                        <a href={`mailto:${item.email}`} className="text-slate-900 font-medium hover:text-blue-600 block truncate max-w-[170px]">{item.email}</a>
                        <a href={`tel:${item.phone}`} className="text-slate-400 text-[11px] hover:text-blue-600">{item.phone}</a>
                      </td>
                      <td className="p-4">
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold inline-block max-w-[180px] truncate">
                          {item.course}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="text-slate-900">{item.experience || '—'}</div>
                        <div className="text-slate-400 text-[11px]">{item.batch || '—'}</div>
                      </td>
                      <td className="p-4 text-slate-400 whitespace-nowrap">{item.created_at}</td>
                      <td className="p-4">
                        <select
                          value={item.status || 'Pending'}
                          onChange={e => run(updateEnrollmentStatus(item.id, e.target.value), `Marked as ${e.target.value}.`)}
                          className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold font-display cursor-pointer focus:outline-none focus:border-blue-500 ${statusStyles[item.status] || statusStyles.Pending}`}
                        >
                          {ENROLLMENT_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button onClick={() => openView(item)} title="View application" className="p-2 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 transition-colors cursor-pointer">
                            <Eye size={14} />
                          </button>
                          <button onClick={() => askDelete(item)} title="Delete application" className="p-2 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 transition-colors cursor-pointer">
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

          <Pagination page={safePage} pageCount={pageCount} total={filtered.length} pageSize={PAGE_SIZE} onPage={setPage} />
        </>
      )}

      {/* Application detail */}
      <Modal
        open={!!viewing}
        onClose={() => setViewing(null)}
        title={viewing?.name}
        subtitle={viewing ? `${viewing.reference} · applied ${viewing.created_at}` : ''}
        maxWidth="max-w-xl"
      >
        {viewing && (
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-3">
              <a href={`mailto:${viewing.email}`} className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-colors">
                <Mail size={15} className="text-blue-600 flex-shrink-0" />
                <span className="text-xs text-slate-900 font-medium truncate">{viewing.email}</span>
              </a>
              <a href={`tel:${viewing.phone}`} className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-colors">
                <Phone size={15} className="text-emerald-600 flex-shrink-0" />
                <span className="text-xs text-slate-900 font-medium truncate">{viewing.phone}</span>
              </a>
            </div>

            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200">
              <span className="text-[10px] font-bold text-blue-600 uppercase font-display block mb-1">Applied for</span>
              <span className="font-display font-bold text-slate-900 text-sm">{viewing.course}</span>
            </div>

            <dl className="grid grid-cols-3 gap-y-3 gap-x-4 text-xs">
              <dt className="text-slate-500 font-semibold font-display">Experience</dt>
              <dd className="col-span-2 text-slate-900">{viewing.experience || '—'}</dd>
              <dt className="text-slate-500 font-semibold font-display">Preferred batch</dt>
              <dd className="col-span-2 text-slate-900">{viewing.batch || '—'}</dd>
              <dt className="text-slate-500 font-semibold font-display flex items-center gap-1.5"><Building2 size={12} />Company</dt>
              <dd className="col-span-2 text-slate-900">{viewing.company || '—'}</dd>
              <dt className="text-slate-500 font-semibold font-display flex items-center gap-1.5"><MapPin size={12} />City</dt>
              <dd className="col-span-2 text-slate-900">{viewing.city || '—'}</dd>
              <dt className="text-slate-500 font-semibold font-display">Consent</dt>
              <dd className="col-span-2 text-slate-900">{viewing.consent ? 'Agreed to be contacted' : 'Not given'}</dd>
            </dl>

            {viewing.goals && (
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 font-display mb-2">
                  <Target size={13} className="text-blue-600" />Career goals
                </div>
                <p className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-sans leading-relaxed whitespace-pre-wrap">
                  {viewing.goals}
                </p>
              </div>
            )}

            <Field label="Application status">
              <SelectInput
                value={viewing.status || 'Pending'}
                onChange={e => {
                  run(updateEnrollmentStatus(viewing.id, e.target.value), `Marked as ${e.target.value}.`)
                  setViewing(v => ({ ...v, status: e.target.value }))
                }}
                options={ENROLLMENT_STATUSES}
              />
            </Field>

            <Field label="Internal note" hint="Visible only to admins — advisor call outcome, batch assigned, payment status.">
              <TextArea rows={4} value={note} onChange={e => setNote(e.target.value)} placeholder="Admissions notes…" />
            </Field>

            <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <a
                href={`https://wa.me/${String(viewing.phone || '').replace(/\D/g, '')}`}
                target="_blank" rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold font-display hover:bg-emerald-700 transition-colors"
              >
                WhatsApp
              </a>
              <div className="flex items-center gap-2">
                <button onClick={() => askDelete(viewing)} className="px-4 py-2.5 rounded-xl text-xs font-bold font-display text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors">
                  Delete
                </button>
                <button onClick={saveNote} className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold font-display hover:bg-blue-700 cursor-pointer shadow-md transition-colors">
                  Save Note
                </button>
              </div>
            </div>
          </div>
        )}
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
