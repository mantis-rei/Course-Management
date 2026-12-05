import { STATUS_META, TYPES } from '../data'
import { StatusPill, TypePill } from './Pills'

export default function GalleryView({ courses, onOpen }) {
  if (!courses.length) {
    return (
      <div className="gallery" style={{ display: 'block' }}>
        <div className="empty-state">
          <div className="big">🖼️</div>
          Nothing to show — adjust your filter or add a course.
        </div>
      </div>
    )
  }
  return (
    <div className="gallery">
      {courses.map((c) => {
        const tMeta = TYPES[c.type] || TYPES.Standard
        const done = c.status === 'Done' || c.status === 'Complete'
        return (
          <div key={c.id} className="gcard" onClick={() => onOpen(c)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <TypePill type={c.type} meta={tMeta} />
              <StatusPill value={c.status} onChange={() => {}} />
            </div>
            <div>
              <div className="gcode">{c.code}</div>
              <div className="gname">{c.name}</div>
            </div>
            <div className="grow">
              <span>{c.semester}</span>
              <span>{c.credits} credits</span>
            </div>
            <div style={{ marginTop: 'auto' }}>
              {c.score != null ? (
                <div className={`gscore ${done ? '' : 'none'}`} style={!done ? { color: 'var(--mauve)' } : undefined}>
                  {Number(c.score).toFixed(2).replace(/\.?0+$/, '')}
                  <span style={{ fontSize: 12, color: 'var(--text-faint)', fontWeight: 500 }}> / 100</span>
                </div>
              ) : (
                <div className="gscore none">No score yet</div>
              )}
            </div>
            <div className="grow">
              <span style={{ color: c.enrolled ? '#8fd9b8' : 'var(--text-faint)' }}>
                {c.enrolled ? '✓ Enrolled' : '○ Not enrolled'}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
