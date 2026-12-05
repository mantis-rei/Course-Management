import { useState } from 'react'
import { STATUS_META, TYPES } from '../data'
import { StatusPill, TypePill } from './Pills'
import { CommentIcon, DotsIcon, PlusIcon, TrashIcon } from './icons'

const SEM_ORDER = ['Fall 2024', 'Spring 2025', 'Summer 2025', 'Fall 2025', 'Winter 2025', 'Spring 2026', 'Summer 2026', 'Fall 2026']
export const semesterRank = (s) => {
  const i = SEM_ORDER.indexOf(s)
  return i === -1 ? 99 : i
}

export function sortCourses(courses, sort) {
  const dir = sort.dir === 'asc' ? 1 : -1
  const val = (c) => {
    switch (sort.field) {
      case 'Semester': return semesterRank(c.semester)
      case 'Credits':  return Number(c.credits) || 0
      case 'Score':    return c.score == null ? -Infinity : Number(c.score)
      case 'Status':   return STATUS_ORDER.indexOf(c.status)
      default:         return String(c[sort.field.toLowerCase()] ?? '').toLowerCase()
    }
  }
  return [...courses].sort((a, b) => {
    const va = val(a), vb = val(b)
    if (va < vb) return -1 * dir
    if (va > vb) return 1 * dir
    return a.name.localeCompare(b.name)
  })
}
const STATUS_ORDER = ['To-do', 'Not started', 'In progress', 'Complete', 'Done']

function ScoreCell({ course, onPatch }) {
  const [editing, setEditing] = useState(false)
  const done = course.status === 'Done' || course.status === 'Complete'

  if (editing) {
    return (
      <input
        className="num-input"
        type="number"
        step="0.01"
        autoFocus
        defaultValue={course.score ?? ''}
        onBlur={(e) => {
          const v = e.target.value === '' ? null : Number(e.target.value)
          onPatch(course.id, { score: Number.isNaN(v) ? null : v })
          setEditing(false)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.target.blur()
          if (e.key === 'Escape') setEditing(false)
        }}
      />
    )
  }
  return course.score != null ? (
    <span
      style={{ color: done ? '#8fd9b8' : 'var(--text)', fontWeight: 600, cursor: 'text' }}
      onClick={() => setEditing(true)}
      title="Click to edit score"
    >
      {Number(course.score).toFixed(2).replace(/\.?0+$/, '')}
    </span>
  ) : (
    <span
      className="cell-empty"
      style={{ cursor: 'text' }}
      onClick={() => setEditing(true)}
      title="Click to add score"
    >
      —
    </span>
  )
}

export default function CourseTable({
  courses,
  onPatch,
  onOpen,
  onDelete,
  onAdd,
  selectedId,
  onSelect,
  bare = false,
}) {
  const [rowMenu, setRowMenu] = useState(null)

  return (
    <div className="table-wrap" style={bare ? { margin: 0, flex: 'none' } : undefined}>
      <table className="courses">
        <thead>
          <tr>
            <th style={{ width: 130 }}>Type</th>
            <th style={{ width: 120 }}>Code</th>
            <th>Course name</th>
            <th style={{ width: 130 }}>Semester</th>
            <th style={{ width: 80 }}>Credits</th>
            <th style={{ width: 80 }}>Score</th>
            <th style={{ width: 86 }}>Enrolled</th>
            <th style={{ width: 140 }}>Status</th>
            <th style={{ width: 40 }} />
          </tr>
        </thead>
        <tbody>
          {courses.length === 0 && (
            <tr>
              <td colSpan={9}>
                <div className="empty-state">
                  <div className="big">🗂️</div>
                  No courses match the current filter.<br />
                  Adjust the “Status is” filter or add a new course.
                </div>
              </td>
            </tr>
          )}
          {courses.map((c) => {
            const tMeta = TYPES[c.type] || TYPES.Standard
            return (
              <tr
                key={c.id}
                className={[
                  selectedId === c.id ? 'selected' : '',
                  rowMenu === c.id ? 'row-menu-open' : '',
                ].join(' ')}
                onClick={() => onSelect(c.id)}
              >
                <td><TypePill type={c.type} meta={tMeta} /></td>
                <td style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--text-dim)' }}>
                  {c.code || <span className="cell-empty">—</span>}
                </td>
                <td>
                  <div className="course-name-cell">
                    <button
                      className="course-name-link"
                      onClick={(e) => { e.stopPropagation(); onOpen(c) }}
                    >
                      {c.name || 'Untitled course'}
                    </button>
                    {c.notes && (
                      <span className="comment-badge" title={c.notes}>
                        <CommentIcon size={12} /> 1
                      </span>
                    )}
                  </div>
                </td>
                <td style={{ whiteSpace: 'nowrap', color: 'var(--text-dim)' }}>{c.semester}</td>
                <td>{c.credits}</td>
                <td><ScoreCell course={c} onPatch={onPatch} /></td>
                <td>
                  <input
                    type="checkbox"
                    className="enroll-check"
                    checked={!!c.enrolled}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => onPatch(c.id, { enrolled: e.target.checked })}
                    title={c.enrolled ? 'Enrolled — uncheck to drop' : 'Not enrolled — check to enroll'}
                  />
                </td>
                <td>
                  <div onClick={(e) => e.stopPropagation()}>
                    <StatusPill value={c.status} onChange={(s) => onPatch(c.id, { status: s })} />
                  </div>
                </td>
                <td style={{ position: 'relative' }}>
                  <button
                    className="icon-btn"
                    style={{ opacity: rowMenu === c.id ? 1 : undefined }}
                    onClick={(e) => { e.stopPropagation(); setRowMenu(rowMenu === c.id ? null : c.id) }}
                    title="Row actions"
                  >
                    <DotsIcon size={15} />
                  </button>
                  {rowMenu === c.id && (
                    <>
                      <div className="menu-backdrop" onClick={() => setRowMenu(null)} />
                      <div className="menu" style={{ top: '100%', right: 0, minWidth: 170 }}>
                        <button className="menu-item" onClick={() => { onOpen(c); setRowMenu(null) }}>
                          ✏️ Open course
                        </button>
                        <button
                          className="menu-item"
                          onClick={() => {
                            onPatch(c.id, { enrolled: !c.enrolled })
                            setRowMenu(null)
                          }}
                        >
                          {c.enrolled ? '☑️ Mark not enrolled' : '✅ Mark enrolled'}
                        </button>
                        <div className="menu-divider" />
                        <button
                          className="menu-item"
                          style={{ color: 'var(--danger)' }}
                          onClick={() => { onDelete(c.id); setRowMenu(null) }}
                        >
                          <TrashIcon size={14} /> Delete
                        </button>
                      </div>
                    </>
                  )}
                </td>
              </tr>
            )
          })}
          <tr onClick={() => onAdd()}>
            <td colSpan={9}>
              <div className="add-row">
                <span className="plus"><PlusIcon size={11} /></span>
                Add a course
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
