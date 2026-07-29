import { useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import {
  Plus, Trash2, Download, Inbox, Mail, Phone, MessageSquare,
  Search as SearchIcon, Eye,
} from 'lucide-react'
import {
  addContact, updateContact, updateContactStatus, deleteContact,
  bulkDelete, bulkSetContactStatus, CONTACT_STATUSES,
} from '../../lib/store'
import {
  Modal, ConfirmDialog, Field, TextInput, TextArea, SelectInput,
  BulkBar, EmptyState, Pagination, PageHeader, Checkbox, downloadCSV,
} from './ui'

const PAGE_SIZE = 10

const statusStyles = {
  New: 'bg-amber-50 text-amber-700 border-amber-200',
  Contacted: 'bg-blue-50 text-blue-700 border-blue-200',
  Closed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
}

const emptyForm = { name: '', email: '', phone: '', company: '', role: '', message: '' }

export default function ContactsManager({ contacts, onChanged }) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState([])

  const [addOpen, setAddOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [viewing, setViewing] = useState(null)
  const [note, setNote] = useState('')
  const [confirm, setConfirm] = useState(null)

  const counts = useMemo(() => ({
    All: contacts.length,
    New: contacts.filter(c => c.status === 'New').length,
    Contacted: contacts.filter(c => c.status === 'Contacted').length,
    Closed: contacts.filter(c => c.status === 'Closed').length,
  }), [contacts])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return contacts.filter(c => {
      const matchesSearch = term === '' ||
        ['name', 'email', 'phone', 'company', 'role', 'message', 'course']
          .some(k => String(c[k] ?? '').toLowerCase().includes(term))
      const matchesStatus = statusFilter === 'All' || c.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [contacts, search, statusFilter])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, pageCount)
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const allOnPageSelected = paged.length > 0 && paged.every(c => selected.includes(c.id))
  const toggleSelect = id => setSelected(p => (p.includes(id) ? p.filter(s => s !== id) : [...p, id]))
  const toggleSelectAllOnPage = () =>
    setSelected(p => (allOnPageSelected
      ? p.filter(id => !paged.some(c => c.id === id))
      : [...new Set([...p, ...paged.map(c => c.id)])]))

  const run = (result, message) => {
    if (!result.ok) { toast.error(result.error); return }
    toast.success(message)
    onChanged()
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required.'
    if (!form.email.trim()) e.email = 'Email is required.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address.'
    if (form.phone && !/^[\d+\-\s()]{7,20}$/.test(form.phone)) e.phone = 'Enter a valid phone number.'
    if (!form.message.trim()) e.message = 'Add the enquiry details.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleAdd = e => {
    e.preventDefault()
    if (!validate()) return
    const result = addContact({ ...form })
    if (!result.ok) { toast.error(result.error); return }
    toast.success(`Enquiry from ${form.name} logged.`)
    setAddOpen(false)
    setForm(emptyForm)
    onChanged()
  }

  const openView = contact => {
    setViewing(contact)
    setNote(contact.admin_note || '')
  }

  const saveNote = () => {
    run(updateContact(viewing.id, { admin_note: note }), 'Internal note saved.')
    setViewing(v => ({ ...v, admin_note: note }))
  }

  const askDelete = contact => setConfirm({
    title: `Delete enquiry from ${contact.name}?`,
    message: 'This permanently removes the lead record. This cannot be undone.',
    confirmLabel: 'Delete enquiry',
    onConfirm: () => {
      run(deleteContact(contact.id), 'Enquiry deleted.')
      if (viewing?.id === contact.id) setViewing(null)
      setConfirm(null)
    },
  })

  const askBulkDelete = () => setConfirm({
    title: `Delete ${selected.length} enquiries?`,
    message: 'All selected lead records will be permanently removed. This cannot be undone.',
    confirmLabel: `Delete ${selected.length}`,
    onConfirm: () => {
      run(bulkDelete('contacts', selected), `Deleted ${selected.length} enquiries.`)
      setSelected([]); setConfirm(null)
    },
  })

  const handleExport = () => {
    downloadCSV(`elevaite_enquiries_${Date.now()}.csv`, filtered, [
      { label: 'ID', get: r => r.id },
      { label: 'Name', get: r => r.name },
      { label: 'Email', get: r => r.email },
      { label: 'Phone', get: r => r.phone },
      { label: 'Company', get: r => r.company },
      { label: 'Role', get: r => r.role },
      { label: 'Course', get: r => r.course },
      { label: 'Message', get: r => r.message },
      { label: 'Status', get: r => r.status },
      { label: 'Internal note', get: r => r.admin_note },
      { label: 'Received', get: r => r.created_at },
    ])
    toast.success(`Exported ${filtered.length} enquiries to CSV.`)
  }

  return (
    <div>
      <PageHeader
        title={`Contact Enquiries (${contacts.length})`}
        subtitle="Every submission from the website contact form"
      >
        <button onClick={() => { setForm(emptyForm); setErrors({}); setAddOpen(true) }} className="px-3.5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs font-display hover:bg-emerald-700 transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs">
          <Plus size={14} />Log Lead
        </button>
        <button onClick={handleExport} className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold font-display hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer">
          <Download size={13} className="text-blue-600" />Export CSV
        </button>
      </PageHeader>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
          {['All', ...CONTACT_STATUSES].map(s => (
            <button
              key={s}
              onClick={() => { setStatusFilter(s); setPage(1) }}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold font-display transition-colors cursor-pointer ${
                statusFilter === s ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              {s} ({counts[s]})
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80">
          <SearchIcon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-blue-600 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder="Search name, email, phone, company…"
            className="w-full pl-10 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 font-sans focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      <BulkBar
        count={selected.length}
        onClear={() => setSelected([])}
        actions={[
          ...CONTACT_STATUSES.map(s => ({
            label: `Mark ${s}`,
            onClick: () => { run(bulkSetContactStatus(selected, s), `Marked ${selected.length} as ${s}.`); setSelected([]) },
          })),
          { label: 'Delete', Icon: Trash2, tone: 'danger', onClick: askBulkDelete },
        ]}
      />

      {filtered.length === 0 ? (
        <EmptyState
          Icon={Inbox}
          title={search || statusFilter !== 'All' ? 'No enquiries match those filters' : 'No enquiries here'}
          message={search || statusFilter !== 'All' ? 'Try a different search term or status.' : 'Form submissions from the website will show up in this inbox.'}
          actionLabel={search || statusFilter !== 'All' ? 'Clear filters' : '+ Log Lead'}
          onAction={() => {
            if (search || statusFilter !== 'All') { setSearch(''); setStatusFilter('All') }
            else { setForm(emptyForm); setAddOpen(true) }
          }}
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
                    <th className="p-4">Lead</th>
                    <th className="p-4">Contact</th>
                    <th className="p-4">Company / Role</th>
                    <th className="p-4">Message</th>
                    <th className="p-4">Received</th>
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
                        {item.course && <div className="text-slate-400 text-[11px] truncate max-w-[180px]">{item.course}</div>}
                      </td>
                      <td className="p-4">
                        <a href={`mailto:${item.email}`} className="text-slate-900 font-medium hover:text-blue-600 block truncate max-w-[180px]">{item.email}</a>
                        <a href={`tel:${item.phone}`} className="text-slate-400 text-[11px] hover:text-blue-600">{item.phone || 'N/A'}</a>
                      </td>
                      <td className="p-4">
                        <div className="truncate max-w-[150px]">{item.company || 'Enterprise'}</div>
                        <div className="text-slate-400 text-[11px] truncate max-w-[150px]">{item.role || 'Professional'}</div>
                      </td>
                      <td className="p-4 max-w-[220px] truncate">{item.message || 'No message provided'}</td>
                      <td className="p-4 text-slate-400 whitespace-nowrap">{item.created_at}</td>
                      <td className="p-4">
                        <select
                          value={item.status || 'New'}
                          onChange={e => run(updateContactStatus(item.id, e.target.value), `Marked as ${e.target.value}.`)}
                          className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold font-display cursor-pointer focus:outline-none focus:border-blue-500 ${statusStyles[item.status] || statusStyles.New}`}
                        >
                          {CONTACT_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button onClick={() => openView(item)} title="View enquiry" className="p-2 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 transition-colors cursor-pointer">
                            <Eye size={14} />
                          </button>
                          <button onClick={() => askDelete(item)} title="Delete enquiry" className="p-2 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 transition-colors cursor-pointer">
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

      {/* Detail drawer */}
      <Modal
        open={!!viewing}
        onClose={() => setViewing(null)}
        title={viewing?.name}
        subtitle={`Enquiry received ${viewing?.created_at}`}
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
                <span className="text-xs text-slate-900 font-medium truncate">{viewing.phone || 'Not provided'}</span>
              </a>
            </div>

            <dl className="grid grid-cols-3 gap-y-3 gap-x-4 text-xs">
              <dt className="text-slate-500 font-semibold font-display">Company</dt>
              <dd className="col-span-2 text-slate-900">{viewing.company || '—'}</dd>
              <dt className="text-slate-500 font-semibold font-display">Role</dt>
              <dd className="col-span-2 text-slate-900">{viewing.role || '—'}</dd>
              {viewing.course && (<>
                <dt className="text-slate-500 font-semibold font-display">Course</dt>
                <dd className="col-span-2 text-slate-900">{viewing.course}</dd>
              </>)}
            </dl>

            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 font-display mb-2">
                <MessageSquare size={13} className="text-blue-600" />Enquiry message
              </div>
              <p className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-sans leading-relaxed whitespace-pre-wrap">
                {viewing.message || 'No message provided.'}
              </p>
            </div>

            <Field label="Status">
              <SelectInput
                value={viewing.status || 'New'}
                onChange={e => {
                  run(updateContactStatus(viewing.id, e.target.value), `Marked as ${e.target.value}.`)
                  setViewing(v => ({ ...v, status: e.target.value }))
                }}
                options={CONTACT_STATUSES}
              />
            </Field>

            <Field label="Internal note" hint="Visible only to admins — call outcome, next steps.">
              <TextArea rows={4} value={note} onChange={e => setNote(e.target.value)} placeholder="Counselor notes…" />
            </Field>

            <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <a
                href={`https://wa.me/${String(viewing.phone || '').replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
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

      {/* Manual lead entry */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Log New Contact Enquiry" subtitle="Record a lead captured over phone, email or an event" maxWidth="max-w-xl">
        <form onSubmit={handleAdd} className="space-y-4">
          <Field label="Lead Name" required error={errors.name}>
            <TextInput value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} error={errors.name} placeholder="e.g. Rajesh Kumar" />
          </Field>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Email" required error={errors.email}>
              <TextInput type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} error={errors.email} placeholder="rajesh@corp.com" />
            </Field>
            <Field label="Phone" error={errors.phone}>
              <TextInput value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} error={errors.phone} placeholder="+91 98765 43210" />
            </Field>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Company">
              <TextInput value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="e.g. Infosys" />
            </Field>
            <Field label="Role">
              <TextInput value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} placeholder="Tech Lead" />
            </Field>
          </div>

          <Field label="Enquiry details" required error={errors.message}>
            <TextArea rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} error={errors.message} placeholder="Requirements…" />
          </Field>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button type="button" onClick={() => setAddOpen(false)} className="px-4 py-2.5 rounded-xl text-xs font-bold font-display text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold font-display hover:bg-emerald-700 cursor-pointer shadow-md transition-colors">
              Log Lead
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
