import { useEffect, useRef, useState } from 'react'
import { IMPORTABLE, SEMESTERS, STATUSES, TYPES, newCourse, parseCSV, toCSV } from '../data'
import { XIcon } from './icons'

/* ── Course detail / edit modal ───────────────────────────── */
export function CourseModal({ course, isNew, onSave, onClose, onDelete }) {
  const [form, setForm] = useState({ ...course })
  const nameRef = useRef(null)

  useEffect(() => { if (isNew) nameRef.current?.focus() }, [isNew])

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>🎓 {isNew ? 'New course' : 'Course details'}</h2>
        <p className="subtitle">
          {isNew ? 'Add a course to your plan.' : `Editing ${course.code || course.name}`}
        </p>

        <div className="field-row">
          <div className="field">
            <label>Course code</label>
            <input
              type="text"
              placeholder="e.g. INSY 8022"
              value={form.code}
              onChange={set('code')}
            />
          </div>
          <div className="field">
            <label>Type</label>
            <select value={form.type} onChange={set('type')}>
              {Object.keys(TYPES).map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>

        <div className="field">
          <label>Course name</label>
          <input ref={nameRef} type="text" placeholder="e.g. Database Design and Modeling" value={form.name} onChange={set('name')} />
        </div>

        <div className="field-row">
          <div className="field">
            <label>Semester</label>
            <select value={form.semester} onChange={set('semester')}>
              {SEMESTERS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Status</label>
            <select value={form.status} onChange={set('status')}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label>Credits</label>
            <input type="number" min="0" max="12" step="0.5" value={form.credits} onChange={set('credits')} />
          </div>
          <div className="field">
            <label>Score (optional)</label>
            <input
              type="number"
              step="0.01"
              placeholder="—"
              value={form.score ?? ''}
              onChange={(e) => setForm((f) => ({ ...f, score: e.target.value === '' ? null : Number(e.target.value) }))}
            />
          </div>
        </div>

        <div className="field">
          <label>Notes / comments</label>
          <textarea
            placeholder="Professor, meeting times, reminders…"
            value={form.notes}
            onChange={set('notes')}
          />
        </div>

        <div className="field" style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <input
            type="checkbox"
            className="enroll-check"
            checked={!!form.enrolled}
            onChange={(e) => setForm((f) => ({ ...f, enrolled: e.target.checked }))}
            id="enr"
          />
          <label htmlFor="enr" style={{ margin: 0, textTransform: 'none', fontSize: 14, color: 'var(--text)' }}>
            I am enrolled in this course
          </label>
        </div>

        <div className="modal-actions">
          {!isNew && (
            <button className="btn danger" style={{ marginRight: 'auto' }} onClick={() => onDelete(course.id)}>
              Delete course
            </button>
          )}
          <button className="btn ghost" onClick={onClose}>Cancel</button>
          <button
            className="btn primary"
            disabled={!form.name.trim() && !form.code.trim()}
            onClick={() => onSave({ ...form, credits: Number(form.credits) || 0 })}
          >
            {isNew ? 'Add to plan' : 'Save changes'}
          </button>
        </div>
      </div>
    </div>
  )
}

/* ── Import modal — CSV upload/paste + catalogue picker ───── */
export function ImportModal({ existing, onImport, onClose }) {
  const [csvText, setCsvText] = useState('')
  const [drag, setDrag] = useState(false)
  const [picked, setPicked] = useState([])
  const fileRef = useRef(null)

  const preview = csvText.trim() ? parseCSV(csvText) : null
  const existingCodes = new Set(existing.map((c) => c.code.toLowerCase()))
  const catalogue = IMPORTABLE.filter((c) => !existingCodes.has(c.code.toLowerCase()))

  const readFile = (file) => {
    const reader = new FileReader()
    reader.onload = () => setCsvText(String(reader.result))
    reader.readAsText(file)
  }

  const doImport = () => {
    const rows = []
    if (preview?.rows.length) rows.push(...preview.rows)
    picked.forEach((id) => {
      const item = catalogue.find((c) => c.code === id)
      if (item) rows.push(newCourse(item))
    })
    if (rows.length) onImport(rows)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>📥 Import courses</h2>
        <p className="subtitle">
          Bring your course list in from a CSV export (Notion, Excel, registrar portal) or pick from the programme catalogue.
        </p>

        <div
          className={`import-drop${drag ? ' drag' : ''}`}
          onClick={() => fileRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDrag(false)
            const f = e.dataTransfer.files?.[0]
            if (f) readFile(f)
          }}
        >
          <div className="big">🗒️</div>
          Drop a .csv file here, or click to browse<br />
          <span style={{ fontSize: 12 }}>Columns recognised: Code, Name, Type, Semester, Credits, Score, Enrolled, Status</span>
          <input
            ref={fileRef}
            type="file"
            accept=".csv,text/csv,.txt"
            style={{ display: 'none' }}
            onChange={(e) => e.target.files?.[0] && readFile(e.target.files[0])}
          />
        </div>

        <div className="field">
          <label>…or paste CSV text</label>
          <textarea
            placeholder={'Code,Name,Semester,Credits\nINSY 8700,Cloud Systems,Fall 2025,3'}
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            style={{ minHeight: 70 }}
          />
        </div>

        {preview && (
          <div className="import-preview">
            {preview.rows.length > 0 && (
              <div className="ok">✓ {preview.rows.length} course{preview.rows.length > 1 ? 's' : ''} ready to import:</div>
            )}
            {preview.rows.slice(0, 6).map((r, i) => (
              <div key={i}>• {r.code} — {r.name} <span style={{ color: 'var(--text-faint)' }}>({r.semester}, {r.credits} cr)</span></div>
            ))}
            {preview.rows.length > 6 && <div>…and {preview.rows.length - 6} more</div>}
            {preview.errors.map((err, i) => (
              <div key={i} className="err">⚠ {err}</div>
            ))}
          </div>
        )}

        {catalogue.length > 0 && (
          <>
            <div className="field">
              <label>Programme catalogue</label>
              {catalogue.map((c) => {
                const on = picked.includes(c.code)
                return (
                  <div
                    key={c.code}
                    className="catalogue-item"
                    style={{ cursor: 'pointer', borderColor: on ? 'var(--sand)' : undefined }}
                    onClick={() =>
                      setPicked((p) => (on ? p.filter((x) => x !== c.code) : [...p, c.code]))
                    }
                  >
                    <input type="checkbox" className="enroll-check" checked={on} readOnly />
                    <div className="info">
                      <div className="cname">{c.name}</div>
                      <div className="cmeta">{c.code} · {c.semester} · {c.credits} credits · {c.type}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}

        <div className="modal-actions">
          <button className="btn ghost" onClick={onClose}>Cancel</button>
          <button
            className="btn primary"
            disabled={!preview?.rows.length && picked.length === 0}
            onClick={doImport}
          >
            Import {(preview?.rows.length || 0) + picked.length} course{((preview?.rows.length || 0) + picked.length) !== 1 ? 's' : ''}
          </button>
        </div>
      </div>
    </div>
  )
}

export { toCSV }
