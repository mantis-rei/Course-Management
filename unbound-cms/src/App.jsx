import { useMemo, useState } from 'react'
import { useCourses } from './storage'
import { newCourse, toCSV } from './data'
import { semesterRank, sortCourses } from './components/CourseTable'
import Sidebar, { COLLABORATORS } from './components/Sidebar'
import CourseTable from './components/CourseTable'
import GalleryView from './components/GalleryView'
import { SortControl, StatusFilterMenu } from './components/Pills'
import { CourseModal, ImportModal } from './components/Modals'
import {
  DotsIcon, ExportIcon, GalleryIcon, ImportIcon, LayersIcon, LinkIcon,
  SearchIcon, ShareIcon, StarIcon, TableIcon,
} from './components/icons'

const VIEWS = [
  { id: 'all', label: 'All Courses', icon: TableIcon },
  { id: 'semester', label: 'By Semester', icon: LayersIcon },
  { id: 'gallery', label: 'Gallery', icon: GalleryIcon },
]

export default function App() {
  const [courses, setCourses] = useStateLoader()
  const [view, setView] = useState('all')
  const [statusFilter, setStatusFilter] = useState([])      // active (saved) filter
  const [pendingFilter, setPendingFilter] = useState([])    // unsaved dropdown selection
  const [sort, setSort] = useState({ field: 'Semester', dir: 'asc' })
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [modal, setModal] = useState(null)                  // { course, isNew } | 'import'
  const [toast, setToast] = useState(null)
  const [fav, setFav] = useState(false)

  const flash = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2400)
  }

  /* ── CRUD ─────────────────────────────────────────────── */
  const patchCourse = (id, patch) =>
    setCourses((cs) => cs.map((c) => (c.id === id ? { ...c, ...patch } : c)))

  const deleteCourse = (id) => {
    setCourses((cs) => cs.filter((c) => c.id !== id))
    setModal(null)
    flash('🗑️ Course removed from plan')
  }

  const saveCourse = (form) => {
    setCourses((cs) => {
      const i = cs.findIndex((c) => c.id === form.id)
      if (i === -1) return [...cs, form]
      const next = [...cs]
      next[i] = form
      return next
    })
    setModal(null)
    flash('✅ Saved')
  }

  const importCourses = (rows) => {
    setCourses((cs) => {
      const seen = new Set(cs.map((c) => `${c.code.toLowerCase()}|${c.name.toLowerCase()}`))
      const fresh = rows.filter((r) => !seen.has(`${r.code.toLowerCase()}|${r.name.toLowerCase()}`))
      return [...cs, ...fresh]
    })
    setModal(null)
    flash(`📥 Imported ${rows.length} course${rows.length > 1 ? 's' : ''}`)
  }

  const exportCSV = () => {
    const blob = new Blob([toCSV(courses)], { type: 'text/csv' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'unboundcms-course-plan.csv'
    a.click()
    URL.revokeObjectURL(a.href)
    flash('⬇️ Exported as CSV')
  }

  /* ── Derived data ─────────────────────────────────────── */
  const stats = useMemo(() => {
    const by = (fn) => courses.filter(fn).length
    const doneList = courses.filter((c) => c.status === 'Done' || c.status === 'Complete')
    const scored = doneList.filter((c) => c.score != null)
    const avg = scored.length
      ? scored.reduce((s, c) => s + Number(c.score), 0) / scored.length
      : null
    return {
      total: courses.length,
      enrolled: by((c) => c.enrolled),
      inProgress: by((c) => c.status === 'In progress'),
      notStarted: by((c) => c.status === 'Not started' || c.status === 'To-do'),
      done: doneList.length,
      creditsEarned: doneList.reduce((s, c) => s + (Number(c.credits) || 0), 0),
      creditsPlanned: courses.reduce((s, c) => s + (Number(c.credits) || 0), 0),
      avgScore: avg,
      pct: courses.length ? Math.round((doneList.length / courses.length) * 100) : 0,
    }
  }, [courses])

  const visible = useMemo(() => {
    let list = courses
    if (statusFilter.length) list = list.filter((c) => statusFilter.includes(c.status))
    if (query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.semester.toLowerCase().includes(q)
      )
    }
    return sortCourses(list, sort)
  }, [courses, statusFilter, query, sort])

  const grouped = useMemo(() => {
    const map = new Map()
    for (const c of visible) {
      if (!map.has(c.semester)) map.set(c.semester, [])
      map.get(c.semester).push(c)
    }
    return [...map.entries()].sort((a, b) => semesterRank(a[0]) - semesterRank(b[0]))
  }, [visible])

  /* ── Render ───────────────────────────────────────────── */
  return (
    <div className="app">
      <Sidebar stats={stats} />

      <main className="main">
        {/* top bar */}
        <div className="topbar">
          <div className="crumbs">
            <span>Unbound Space</span><span className="sep">/</span><span>Course Plan</span>
          </div>
          <div className="topbar-right">
            <div className="avatars" title="Shared with 3 collaborators">
              {COLLABORATORS.map((p) => (
                <div key={p.letter} className="avatar" style={{ background: p.color }}>
                  {p.letter}
                </div>
              ))}
            </div>
            <button className="btn" onClick={() => flash('🔗 Share link copied (demo)')}>
              <ShareIcon size={14} /> Share
            </button>
            <button className="icon-btn" title="Copy link"><LinkIcon size={15} /></button>
            <button
              className="icon-btn"
              title={fav ? 'Favorited' : 'Favorite'}
              style={fav ? { color: 'var(--sand)' } : undefined}
              onClick={() => setFav((f) => !f)}
            >
              <StarIcon size={15} fill={fav ? 'currentColor' : 'none'} />
            </button>
            <button className="icon-btn" title="More"><DotsIcon size={16} /></button>
          </div>
        </div>

        {/* page header */}
        <header className="page-head">
          <div className="page-emoji">🎓</div>
          <h1 className="page-title">Course Plan</h1>
          <div className="page-meta">
            <span>Last edited {lastEdited()}</span>
            <span className="chip">{stats.total} courses</span>
            <span className="chip">{stats.enrolled} enrolled</span>
            <span className="chip" style={{ borderColor: 'rgba(192,146,173,.4)', color: '#dcb6c9' }}>
              Shared with D, B, M
            </span>
          </div>
        </header>

        {/* toolbar */}
        <div className="toolbar">
          <div className="view-tabs">
            {VIEWS.map((v) => (
              <button
                key={v.id}
                className={`view-tab${view === v.id ? ' active' : ''}`}
                onClick={() => setView(v.id)}
              >
                <v.icon size={14} /> {v.label}
              </button>
            ))}
          </div>
          <div className="tool-sep" />
          <StatusFilterMenu
            selected={pendingFilter}
            onToggle={(s) => {
              const next = pendingFilter.includes(s)
                ? pendingFilter.filter((x) => x !== s)
                : [...pendingFilter, s]
              setPendingFilter(next)
            }}
            onClear={() => { setPendingFilter([]); setStatusFilter([]) }}
            onSave={() => { setStatusFilter(pendingFilter); flash('👥 View saved for everyone') }}
          />
          <SortControl sort={sort} onSortChange={setSort} />
          <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
            <SearchIcon size={13} style={{ position: 'absolute', left: 9, pointerEvents: 'none', opacity: 0.6 }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter courses…"
              style={{
                background: 'var(--bg-elev)',
                border: '1px solid var(--border)',
                borderRadius: 6,
                padding: '5px 10px 5px 28px',
                fontSize: 13.5,
                width: 170,
                color: 'var(--text)',
              }}
            />
          </div>
          <div className="tool-sep" />
          <button className="btn mauve" onClick={() => setModal({ kind: 'new' })}>
            + New course
          </button>
          <button className="btn" onClick={() => setModal({ kind: 'import' })}>
            <ImportIcon size={14} /> Import
          </button>
          <button className="btn ghost" onClick={exportCSV} title="Export plan as CSV">
            <ExportIcon size={14} /> Export
          </button>

          {JSON.stringify(pendingFilter) !== JSON.stringify(statusFilter) && (
            <div className="save-banner">
              <span>Unsaved view changes</span>
              <button
                className="btn primary"
                style={{ background: 'linear-gradient(135deg,#e08a3c,#d97b2c)' }}
                onClick={() => { setStatusFilter(pendingFilter); flash('👥 View saved for everyone') }}
              >
                Save for everyone
              </button>
            </div>
          )}
        </div>

        {/* stats */}
        <section className="stats">
          <div className="stat-card">
            <div className="stat-label">Progress</div>
            <div className="stat-value">{stats.pct}<small>%</small></div>
            <div className="stat-sub">{stats.done} of {stats.total} completed</div>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${stats.pct}%` }} /></div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Enrolled now</div>
            <div className="stat-value" style={{ color: 'var(--sand)' }}>{stats.enrolled}</div>
            <div className="stat-sub">{stats.inProgress} in progress · {stats.notStarted} not started</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Credits</div>
            <div className="stat-value" style={{ color: '#8fd9b8' }}>
              {stats.creditsEarned}<small> / {stats.creditsPlanned}</small>
            </div>
            <div className="stat-sub">earned vs planned</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Average score</div>
            <div className="stat-value" style={{ color: 'var(--mauve)' }}>
              {stats.avgScore != null ? stats.avgScore.toFixed(1) : '—'}
            </div>
            <div className="stat-sub">across completed courses</div>
          </div>
        </section>

        {/* views */}
        {view === 'all' && (
          <CourseTable
            courses={visible}
            onPatch={patchCourse}
            onOpen={(c) => setModal({ kind: 'edit', course: c })}
            onDelete={deleteCourse}
            onAdd={() => setModal({ kind: 'new' })}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        )}

        {view === 'semester' && (
          <div className="table-wrap" style={{ padding: '18px 20px' }}>
            {grouped.length === 0 && (
              <div className="empty-state"><div className="big">🗓️</div>No courses match the current filter.</div>
            )}
            {grouped.map(([sem, list]) => (
              <div className="sem-group" key={sem}>
                <div className="sem-title">
                  {sem}
                  <span className="count">
                    {list.length} course{list.length > 1 ? 's' : ''} ·{' '}
                    {list.filter((c) => c.enrolled).length} enrolled ·{' '}
                    {list.reduce((s, c) => s + (Number(c.credits) || 0), 0)} credits
                  </span>
                </div>
                <CourseTable
                  courses={list}
                  onPatch={patchCourse}
                  onOpen={(c) => setModal({ kind: 'edit', course: c })}
                  onDelete={deleteCourse}
                  onAdd={() => setModal({ kind: 'new' })}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                  bare
                />
              </div>
            ))}
          </div>
        )}

        {view === 'gallery' && (
          <GalleryView courses={visible} onOpen={(c) => setModal({ kind: 'edit', course: c })} />
        )}
      </main>

      {/* modals */}
      {modal?.kind === 'edit' && (
        <CourseModal
          course={modal.course}
          isNew={false}
          onSave={saveCourse}
          onClose={() => setModal(null)}
          onDelete={deleteCourse}
        />
      )}
      {modal?.kind === 'new' && (
        <CourseModal
          course={newCourse()}
          isNew
          onSave={saveCourse}
          onClose={() => setModal(null)}
          onDelete={deleteCourse}
        />
      )}
      {modal?.kind === 'import' && (
        <ImportModal existing={courses} onImport={importCourses} onClose={() => setModal(null)} />
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

/* small helpers */
function useStateLoader() {
  // wrapper so we keep storage.js as the single source of truth
  return useCourses()
}
function lastEdited() {
  const d = new Date()
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}
