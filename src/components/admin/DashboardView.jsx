import { useRef, useState } from 'react'
import { toast } from 'react-toastify'
import {
  BookOpen, Newspaper, Video, Inbox, GraduationCap, Plus, Download, Upload,
  RotateCcw, TrendingUp, ArrowRight,
} from 'lucide-react'
import { exportAll, importAll, resetAll } from '../../lib/store'
import { ConfirmDialog, PageHeader } from './ui'

function StatCard({ label, value, sub, accent, Icon, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs text-left hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-1">
        <span className="text-xs font-bold text-slate-400 uppercase font-display">{label}</span>
        <Icon size={16} className={`${accent} opacity-70 group-hover:opacity-100 transition-opacity`} />
      </div>
      <div className={`text-3xl font-black font-display ${accent}`}>{value}</div>
      <span className="text-xs text-slate-500 font-sans mt-1 block">{sub}</span>
    </button>
  )
}

export default function DashboardView({ courses, blogs, webinars, contacts, enrollments = [], onNavigate, onChanged }) {
  const [confirm, setConfirm] = useState(null)
  const fileRef = useRef(null)

  const newLeads = contacts.filter(c => c.status === 'New').length
  const pendingEnrollments = enrollments.filter(e => e.status === 'Pending').length
  const liveCourses = courses.filter(c => c.active !== false).length
  const liveBlogs = blogs.filter(b => b.active !== false).length
  const liveWebinars = webinars.filter(w => w.active !== false).length

  const handleBackup = () => {
    const snapshot = exportAll()
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `elevaite_backup_${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Full content backup downloaded.')
  }

  const handleRestoreFile = file => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const result = importAll(JSON.parse(String(reader.result)))
        if (!result.ok) { toast.error(result.error); return }
        toast.success('Backup restored successfully.')
        onChanged()
      } catch {
        toast.error('That file could not be read as JSON.')
      }
    }
    reader.onerror = () => toast.error('Could not read that file.')
    reader.readAsText(file)
    if (fileRef.current) fileRef.current.value = ''
  }

  const askReset = () => setConfirm({
    title: 'Reset all content to defaults?',
    message: 'Every course, article, webinar and enquiry you have added or edited will be discarded. Download a backup first if you want to keep them.',
    confirmLabel: 'Reset everything',
    tone: 'warning',
    onConfirm: () => {
      resetAll()
      toast.success('All content reset to the bundled defaults.')
      onChanged()
      setConfirm(null)
    },
  })

  const recentLeads = contacts.slice(0, 5)

  return (
    <div>
      <PageHeader title="System Overview" subtitle="Live content and lead activity across the ElevAIte website">
        <button onClick={handleBackup} className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold font-display hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer">
          <Download size={13} className="text-blue-600" />Backup JSON
        </button>
      </PageHeader>


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-8">
        <StatCard label="Masterclasses" value={courses.length} sub={`${liveCourses} live on the website`} accent="text-blue-600" Icon={BookOpen} onClick={() => onNavigate('courses')} />
        <StatCard label="Blog Posts" value={blogs.length} sub={`${liveBlogs} published`} accent="text-cyan-600" Icon={Newspaper} onClick={() => onNavigate('blogs')} />
        <StatCard label="Webinars" value={webinars.length} sub={`${liveWebinars} live sessions`} accent="text-purple-600" Icon={Video} onClick={() => onNavigate('webinars')} />
        <StatCard label="Enrollments" value={enrollments.length} sub={`${pendingEnrollments} pending review`} accent="text-amber-600" Icon={GraduationCap} onClick={() => onNavigate('enrollments')} />
        <StatCard label="Enquiries" value={contacts.length} sub={`${newLeads} awaiting follow-up`} accent="text-emerald-600" Icon={Inbox} onClick={() => onNavigate('contacts')} />
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Recent leads */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-slate-200">
            <h2 className="font-display font-bold text-slate-900 text-sm">Latest Enquiries</h2>
            <button onClick={() => onNavigate('contacts')} className="text-xs font-bold text-blue-600 hover:text-blue-800 font-display flex items-center gap-1 cursor-pointer">
              View all <ArrowRight size={12} />
            </button>
          </div>

          {recentLeads.length === 0 ? (
            <div className="p-10 text-center text-slate-400 text-xs font-sans">No enquiries yet.</div>
          ) : (
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase font-display font-bold text-slate-500">
                <tr><th className="p-4">Name</th><th className="p-4">Company</th><th className="p-4">Status</th><th className="p-4">Received</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentLeads.map(lead => (
                  <tr key={lead.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="p-4">
                      <div className="font-bold font-display text-slate-900">{lead.name}</div>
                      <div className="text-slate-400 text-[11px] truncate max-w-[180px]">{lead.email}</div>
                    </td>
                    <td className="p-4 text-slate-600 truncate max-w-[140px]">{lead.company || '—'}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold font-display border ${
                        lead.status === 'New' ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : lead.status === 'Contacted' ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}>{lead.status}</span>
                    </td>
                    <td className="p-4 text-slate-400 whitespace-nowrap">{lead.created_at}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Quick actions */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs p-5">
          <h2 className="font-display font-bold text-slate-900 text-sm mb-4">Quick Actions</h2>
          <div className="space-y-2.5">
            {[
              { label: 'Add a new course', tab: 'courses', Icon: BookOpen, accent: 'text-blue-600 bg-blue-50' },
              { label: 'Publish an article', tab: 'blogs', Icon: Newspaper, accent: 'text-cyan-600 bg-cyan-50' },
              { label: 'Schedule a webinar', tab: 'webinars', Icon: Video, accent: 'text-purple-600 bg-purple-50' },
              { label: 'Review enrollments', tab: 'enrollments', Icon: GraduationCap, accent: 'text-amber-600 bg-amber-50' },
              { label: 'Review new leads', tab: 'contacts', Icon: Inbox, accent: 'text-emerald-600 bg-emerald-50' },
            ].map(a => (
              <button
                key={a.tab}
                onClick={() => onNavigate(a.tab)}
                className="w-full flex items-center gap-3 p-3 rounded-2xl border border-slate-200 hover:border-blue-300 hover:bg-slate-50 transition-all cursor-pointer text-left group"
              >
                <span className={`w-9 h-9 rounded-xl ${a.accent} flex items-center justify-center flex-shrink-0`}>
                  <a.Icon size={16} />
                </span>
                <span className="text-xs font-bold text-slate-800 font-display flex-1">{a.label}</span>
                <Plus size={14} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
              </button>
            ))}
          </div>

          <div className="mt-5 pt-5 border-t border-slate-100">
            <div className="flex items-center gap-2 mb-1.5">
              <TrendingUp size={14} className="text-purple-600" />
              <span className="text-xs font-bold text-slate-700 font-display">Learners Trained</span>
            </div>
            <div className="text-2xl font-black font-display text-purple-600">200K+</div>
            <span className="text-[11px] text-slate-500 font-sans">Across 800+ corporates</span>
          </div>
        </div>
      </div>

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
