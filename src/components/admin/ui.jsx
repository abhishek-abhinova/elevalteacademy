import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X, Search, AlertTriangle, ChevronLeft, ChevronRight, Upload,
  Link2, ImageOff, Trash2, ArrowUpDown, Inbox,
} from 'lucide-react'

/* Shared building blocks for the admin panel. Tailwind-only, no extra deps. */

const inputBase =
  'w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-900 font-sans ' +
  'focus:outline-none focus:border-blue-500 focus:bg-white transition-colors disabled:opacity-60'

// ── Modal ───────────────────────────────────────────────────────

export function Modal({ open, onClose, title, subtitle, children, maxWidth = 'max-w-2xl' }) {
  // Close on Escape and lock background scroll while open.
  useEffect(() => {
    if (!open) return
    const onKey = e => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[99999] flex items-start justify-center p-4 py-8 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            role="dialog"
            aria-modal="true"
            className={`relative z-10 bg-white rounded-3xl ${maxWidth} w-full p-6 sm:p-8 border border-slate-200 shadow-2xl my-auto`}
          >
            <button
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer transition-colors"
            >
              <X size={18} />
            </button>

            <div className="mb-6 pr-10">
              <h3 className="font-display font-extrabold text-xl text-slate-900">{title}</h3>
              {subtitle && <p className="text-slate-500 text-xs font-sans mt-1">{subtitle}</p>}
            </div>

            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

// ── Confirm dialog ──────────────────────────────────────────────

export function ConfirmDialog({ open, title, message, confirmLabel = 'Delete', tone = 'danger', onConfirm, onCancel }) {
  const tones = {
    danger: { btn: 'bg-rose-600 hover:bg-rose-700', icon: 'bg-rose-50 text-rose-600' },
    warning: { btn: 'bg-amber-600 hover:bg-amber-700', icon: 'bg-amber-50 text-amber-600' },
    primary: { btn: 'bg-blue-600 hover:bg-blue-700', icon: 'bg-blue-50 text-blue-600' },
  }
  const t = tones[tone] || tones.danger

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onCancel}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
            role="alertdialog"
            aria-modal="true"
            className="relative z-10 bg-white rounded-3xl max-w-md w-full p-7 border border-slate-200 shadow-2xl"
          >
            <div className={`w-12 h-12 rounded-2xl ${t.icon} flex items-center justify-center mb-4`}>
              <AlertTriangle size={24} />
            </div>
            <h3 className="font-display font-extrabold text-lg text-slate-900 mb-2">{title}</h3>
            <p className="text-slate-500 text-xs sm:text-sm font-sans leading-relaxed mb-6">{message}</p>

            <div className="flex items-center justify-end gap-3">
              <button
                onClick={onCancel}
                className="px-4 py-2.5 rounded-xl text-xs font-bold font-display text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className={`px-5 py-2.5 rounded-xl ${t.btn} text-white text-xs font-bold font-display cursor-pointer shadow-md transition-colors`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

// ── Form fields ─────────────────────────────────────────────────

export function Field({ label, hint, error, required, children, className = '' }) {
  return (
    <div className={className}>
      <label className="block text-xs font-bold text-slate-700 font-display mb-1">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      {children}
      {error
        ? <p className="text-rose-600 text-[11px] font-sans mt-1">{error}</p>
        : hint && <p className="text-slate-400 text-[11px] font-sans mt-1">{hint}</p>}
    </div>
  )
}

export function TextInput({ error, ...props }) {
  return <input {...props} className={`${inputBase} ${error ? 'border-rose-400' : 'border-slate-200'}`} />
}

export function TextArea({ error, rows = 3, ...props }) {
  return <textarea rows={rows} {...props} className={`${inputBase} resize-y ${error ? 'border-rose-400' : 'border-slate-200'}`} />
}

export function SelectInput({ error, options = [], ...props }) {
  return (
    <select {...props} className={`${inputBase} cursor-pointer ${error ? 'border-rose-400' : 'border-slate-200'}`}>
      {options.map(o => {
        const value = typeof o === 'string' ? o : o.value
        const label = typeof o === 'string' ? o : o.label
        return <option key={value} value={value}>{label}</option>
      })}
    </select>
  )
}

export function Toggle({ checked, onChange, label, hint }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex items-center gap-3 w-full text-left cursor-pointer group"
    >
      <span
        className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${checked ? 'bg-emerald-500' : 'bg-slate-300'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`}
        />
      </span>
      <span>
        <span className="block text-xs font-bold text-slate-700 font-display group-hover:text-slate-900">{label}</span>
        {hint && <span className="block text-[11px] text-slate-400 font-sans">{hint}</span>}
      </span>
    </button>
  )
}

/**
 * Comma/Enter-driven tag editor used for course skills and webinar topics.
 * Value is always an array of strings.
 */
export function TagInput({ value = [], onChange, placeholder, error }) {
  const [draft, setDraft] = useState('')

  const commit = raw => {
    const parts = String(raw).split(',').map(s => s.trim()).filter(Boolean)
    if (parts.length === 0) return
    const next = [...value]
    parts.forEach(p => { if (!next.includes(p)) next.push(p) })
    onChange(next)
    setDraft('')
  }

  return (
    <div>
      <div className={`flex flex-wrap gap-1.5 p-2 bg-slate-50 border rounded-xl min-h-[44px] ${error ? 'border-rose-400' : 'border-slate-200'}`}>
        {value.map(tag => (
          <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-[11px] font-bold font-display">
            {tag}
            <button
              type="button"
              onClick={() => onChange(value.filter(t => t !== tag))}
              aria-label={`Remove ${tag}`}
              className="hover:text-blue-900 cursor-pointer"
            >
              <X size={11} />
            </button>
          </span>
        ))}
        <input
          value={draft}
          onChange={e => {
            // Typing a comma finalises the current tag.
            if (e.target.value.includes(',')) commit(e.target.value)
            else setDraft(e.target.value)
          }}
          onKeyDown={e => {
            if (e.key === 'Enter') { e.preventDefault(); commit(draft) }
            if (e.key === 'Backspace' && draft === '' && value.length) onChange(value.slice(0, -1))
          }}
          onBlur={() => commit(draft)}
          placeholder={value.length ? '' : placeholder}
          className="flex-1 min-w-[120px] bg-transparent px-1.5 text-xs text-slate-900 font-sans focus:outline-none"
        />
      </div>
      <p className="text-slate-400 text-[11px] font-sans mt-1">Press Enter or type a comma to add. Backspace removes the last one.</p>
    </div>
  )
}

/**
 * Image field accepting either a pasted URL or a local file (stored as a
 * data URL). Files are capped because everything lives in localStorage.
 */
const MAX_IMAGE_BYTES = 1_200_000

export function ImagePicker({ value, onChange, onError, error }) {
  const [mode, setMode] = useState(value?.startsWith('data:') ? 'upload' : 'url')
  const [broken, setBroken] = useState(false)
  const fileRef = useRef(null)

  useEffect(() => setBroken(false), [value])

  const handleFile = file => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      onError?.('Please choose an image file.')
      return
    }
    if (file.size > MAX_IMAGE_BYTES) {
      onError?.(`That image is ${(file.size / 1_048_576).toFixed(1)} MB. Keep uploads under 1.2 MB, or paste a URL instead.`)
      return
    }
    const reader = new FileReader()
    reader.onload = () => onChange(String(reader.result))
    reader.onerror = () => onError?.('Could not read that file.')
    reader.readAsDataURL(file)
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        {[
          { key: 'url', label: 'Image URL', Icon: Link2 },
          { key: 'upload', label: 'Upload file', Icon: Upload },
        ].map(({ key, label, Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => setMode(key)}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold font-display flex items-center gap-1.5 cursor-pointer transition-colors ${
              mode === key ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Icon size={12} />{label}
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <div className="w-28 h-20 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex-shrink-0 flex items-center justify-center">
          {value && !broken
            ? <img src={value} alt="" className="w-full h-full object-cover" onError={() => setBroken(true)} />
            : <ImageOff size={20} className="text-slate-400" />}
        </div>

        <div className="flex-1 min-w-0">
          {mode === 'url' ? (
            <TextInput
              type="text"
              value={value?.startsWith('data:') ? '' : value || ''}
              onChange={e => onChange(e.target.value)}
              placeholder="/blog_genai.jpg or https://…"
              error={error}
            />
          ) : (
            <>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={e => handleFile(e.target.files?.[0])}
                className="block w-full text-[11px] text-slate-500 font-sans file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 file:cursor-pointer cursor-pointer"
              />
              <p className="text-slate-400 text-[11px] font-sans mt-1">PNG/JPG/WebP up to 1.2 MB.</p>
            </>
          )}

          {value && (
            <button
              type="button"
              onClick={() => { onChange(''); if (fileRef.current) fileRef.current.value = '' }}
              className="mt-2 text-[11px] font-bold text-rose-600 hover:text-rose-700 font-display flex items-center gap-1 cursor-pointer"
            >
              <Trash2 size={11} />Remove image
            </button>
          )}
          {broken && value && (
            <p className="text-amber-600 text-[11px] font-sans mt-1">That image path could not be loaded — check it exists in /public.</p>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Toolbar (search + filters + sort) ───────────────────────────

export function Toolbar({ search, onSearch, placeholder = 'Search…', filters = [], sort, children }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-6">
      <div className="relative flex-1 min-w-0">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-blue-600 pointer-events-none" />
        <input
          type="search"
          value={search}
          onChange={e => onSearch(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 font-sans focus:outline-none focus:border-blue-500 transition-colors"
        />
      </div>

      {filters.map(f => (
        <select
          key={f.key}
          value={f.value}
          onChange={e => f.onChange(e.target.value)}
          aria-label={f.label}
          className="px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold font-display text-slate-700 cursor-pointer focus:outline-none focus:border-blue-500 transition-colors"
        >
          {f.options.map(o => {
            const value = typeof o === 'string' ? o : o.value
            const label = typeof o === 'string' ? o : o.label
            return <option key={value} value={value}>{label}</option>
          })}
        </select>
      ))}

      {sort && (
        <div className="relative">
          <ArrowUpDown size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <select
            value={sort.value}
            onChange={e => sort.onChange(e.target.value)}
            aria-label="Sort by"
            className="pl-8 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold font-display text-slate-700 cursor-pointer focus:outline-none focus:border-blue-500 transition-colors"
          >
            {sort.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      )}

      {children}
    </div>
  )
}

// ── Bulk action bar ─────────────────────────────────────────────

export function BulkBar({ count, onClear, actions = [] }) {
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
          className="flex flex-wrap items-center gap-3 mb-4 p-3 rounded-2xl bg-blue-50 border border-blue-200"
        >
          <span className="text-xs font-bold text-blue-900 font-display px-1">
            {count} selected
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {actions.map(a => (
              <button
                key={a.label}
                onClick={a.onClick}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold font-display cursor-pointer transition-colors flex items-center gap-1.5 ${
                  a.tone === 'danger'
                    ? 'bg-rose-600 text-white hover:bg-rose-700'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {a.Icon && <a.Icon size={12} />}{a.label}
              </button>
            ))}
          </div>
          <button
            onClick={onClear}
            className="ml-auto text-[11px] font-bold text-blue-700 hover:text-blue-900 font-display cursor-pointer"
          >
            Clear selection
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ── Misc ────────────────────────────────────────────────────────

export function StatusPill({ active, labels = ['Active', 'Draft'], onClick }) {
  const Tag = onClick ? 'button' : 'span'
  return (
    <Tag
      onClick={onClick}
      title={onClick ? `Click to ${active ? 'unpublish' : 'publish'}` : undefined}
      className={`px-2.5 py-1 rounded-full text-[10px] font-bold font-display inline-flex items-center gap-1.5 border ${
        onClick ? 'cursor-pointer' : ''
      } ${active ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-emerald-500' : 'bg-slate-400'}`} />
      {active ? labels[0] : labels[1]}
    </Tag>
  )
}

export function EmptyState({ title, message, actionLabel, onAction, Icon = Inbox }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-2xs">
      <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
        <Icon size={30} />
      </div>
      <h3 className="font-display font-bold text-slate-900 text-lg mb-1">{title}</h3>
      <p className="text-slate-500 font-sans text-xs max-w-sm mx-auto mb-4">{message}</p>
      {actionLabel && (
        <button onClick={onAction} className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold font-display cursor-pointer hover:bg-blue-700 transition-colors">
          {actionLabel}
        </button>
      )}
    </div>
  )
}

export function Pagination({ page, pageCount, total, pageSize, onPage }) {
  if (pageCount <= 1) return null
  const from = (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  return (
    <div className="flex items-center justify-between gap-4 mt-4 px-1">
      <span className="text-[11px] text-slate-500 font-sans">
        Showing <strong className="text-slate-900">{from}–{to}</strong> of <strong className="text-slate-900">{total}</strong>
      </span>
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onPage(page - 1)}
          disabled={page === 1}
          className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 cursor-pointer transition-colors"
          aria-label="Previous page"
        >
          <ChevronLeft size={14} />
        </button>
        {Array.from({ length: pageCount }, (_, i) => i + 1).map(p => (
          <button
            key={p}
            onClick={() => onPage(p)}
            className={`w-8 h-8 rounded-lg text-[11px] font-bold font-display cursor-pointer transition-colors ${
              p === page ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {p}
          </button>
        ))}
        <button
          onClick={() => onPage(page + 1)}
          disabled={page === pageCount}
          className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 cursor-pointer transition-colors"
          aria-label="Next page"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  )
}

export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
      <div>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">{title}</h1>
        <p className="text-slate-500 text-xs sm:text-sm font-sans mt-0.5">{subtitle}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">{children}</div>
    </div>
  )
}

export function Checkbox({ checked, onChange, label }) {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={e => onChange(e.target.checked)}
      aria-label={label}
      className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer accent-blue-600"
    />
  )
}

/** Download any array of objects as a CSV file. */
export function downloadCSV(filename, rows, columns) {
  const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`
  const header = columns.map(c => esc(c.label)).join(',')
  const body = rows.map(r => columns.map(c => esc(c.get(r))).join(',')).join('\n')
  const blob = new Blob([`${header}\n${body}`], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
