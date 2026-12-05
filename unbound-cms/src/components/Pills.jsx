import { useState } from 'react'
import { STATUSES, STATUS_META } from '../data'
import { CheckIcon, ChevronDown, FilterIcon, SortIcon, XIcon } from './icons'

/* Status pill — click to change status inline */
export function StatusPill({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const meta = STATUS_META[value] || STATUS_META['Not started']

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <button
        className="pill"
        style={{ background: meta.bg, color: meta.fg }}
        onClick={(e) => { e.stopPropagation(); setOpen((o) => !o) }}
      >
        <span className="pill-dot" style={{ background: meta.dot }} />
        {value}
        {open && <ChevronDown size={12} />}
      </button>
      {open && (
        <>
          <div className="menu-backdrop" onClick={() => setOpen(false)} />
          <div className="menu" style={{ top: 'calc(100% + 6px)', left: 0, minWidth: 190 }}>
            {STATUSES.map((s) => {
              const m = STATUS_META[s]
              return (
                <button
                  key={s}
                  className="menu-item"
                  onClick={(e) => { e.stopPropagation(); onChange(s); setOpen(false) }}
                >
                  <span className="check-slot">{s === value ? <CheckIcon size={13} /> : null}</span>
                  <span className="m-dot" style={{ background: m.dot }} />
                  {s}
                </button>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}

/* Type pill — read-only badge */
export function TypePill({ type, meta }) {
  return (
    <span className="pill" style={{ background: meta.bg, color: meta.fg }}>
      <span className="pill-dot" style={{ background: meta.dot }} />
      {type}
    </span>
  )
}

/* "Status is" filter dropdown with multi-select + Save for everyone */
export function StatusFilterMenu({ selected, onToggle, onClear, onSave, anchorRef }) {
  const [open, setOpen] = useState(false)
  const label =
    selected.length === 0 ? 'Status' :
    selected.length === 1 ? `Status is ${selected[0]}` :
    `Status is ${selected.length} selected`

  return (
    <div style={{ position: 'relative' }} ref={anchorRef}>
      <button className="filter-pill" onClick={() => setOpen((o) => !o)}>
        <FilterIcon size={13} />
        <strong>{label.split(' ').slice(0, 2).join(' ')}</strong>
        {selected.length > 0 && (
          <span>{selected.length === 1 ? selected[0] : `${selected.length} options`}</span>
        )}
        {selected.length > 0 && (
          <XIcon
            size={12}
            onClick={(e) => { e.stopPropagation(); onClear(); }}
          />
        )}
      </button>
      {open && (
        <>
          <div className="menu-backdrop" onClick={() => setOpen(false)} />
          <div className="menu" style={{ top: 'calc(100% + 6px)', left: 0 }}>
            <div className="menu-header">
              <span><strong>Status</strong> is</span>
              <span>{selected.length}/{STATUSES.length}</span>
            </div>
            {STATUSES.map((s) => {
              const m = STATUS_META[s]
              const on = selected.includes(s)
              return (
                <button
                  key={s}
                  className="menu-item"
                  onClick={() => onToggle(s)}
                >
                  <span
                    className="check-slot"
                    style={{
                      border: '1.5px solid var(--border-strong)',
                      borderRadius: 4,
                      width: 15, height: 15,
                      background: on ? 'var(--sand)' : 'transparent',
                    }}
                  >
                    {on && <CheckIcon size={10} style={{ color: '#09251C' }} />}
                  </span>
                  <span className="m-dot" style={{ background: m.dot }} />
                  {s}
                </button>
              )
            })}
            <div className="menu-divider" />
            <button className="menu-item menu-clear" onClick={onClear}>
              Clear selection
            </button>
            <button
              className="menu-item menu-save-all"
              onClick={() => { onSave(); setOpen(false) }}
            >
              Save for everyone
            </button>
          </div>
        </>
      )}
    </div>
  )
}

/* Sort control */
export function SortControl({ sort, onSortChange }) {
  const [open, setOpen] = useState(false)
  const fields = ['Semester', 'Code', 'Name', 'Credits', 'Score', 'Status']
  return (
    <div style={{ position: 'relative' }}>
      <button className="btn ghost" onClick={() => setOpen((o) => !o)}>
        <SortIcon size={14} /> Sort:{' '}
        <strong style={{ color: 'var(--text)' }}>{sort.field}</strong>
        <span style={{ color: 'var(--sand)' }}>{sort.dir === 'asc' ? '↑' : '↓'}</span>
      </button>
      {open && (
        <>
          <div className="menu-backdrop" onClick={() => setOpen(false)} />
          <div className="menu" style={{ top: 'calc(100% + 6px)', left: 0, minWidth: 200 }}>
            <div className="menu-header"><span><strong>Sort by</strong></span></div>
            {fields.map((f) => (
              <button
                key={f}
                className="menu-item"
                onClick={() => {
                  onSortChange(
                    sort.field === f
                      ? { field: f, dir: sort.dir === 'asc' ? 'desc' : 'asc' }
                      : { field: f, dir: 'asc' }
                  )
                  setOpen(false)
                }}
              >
                <span className="check-slot">{sort.field === f ? <CheckIcon size={13} /> : null}</span>
                {f}
                {sort.field === f && (
                  <span style={{ marginLeft: 'auto', color: 'var(--sand)' }}>
                    {sort.dir === 'asc' ? '↑ asc' : '↓ desc'}
                  </span>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
