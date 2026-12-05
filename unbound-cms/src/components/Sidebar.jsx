import {
  BookIcon, ChevronDown, DotsIcon, HelpIcon, HomeIcon, InboxIcon,
  PlusIcon, SearchIcon, StarIcon,
} from './icons'

const COLLABORATORS = [
  { letter: 'D', color: '#E9C5A2' },
  { letter: 'B', color: '#C092AD' },
  { letter: 'M', color: '#7fc8a9' },
]

export default function Sidebar({ stats }) {
  return (
    <aside className="sidebar">
      <div className="workspace">
        <div className="workspace-avatar">U</div>
        <div className="workspace-name">Unbound Space</div>
        <ChevronDown size={14} />
      </div>

      <div className="side-actions">
        <button className="side-icon-btn" title="Search"><SearchIcon size={16} /></button>
        <button className="side-icon-btn" title="Home"><HomeIcon size={16} /></button>
        <button className="side-icon-btn" title="Inbox">
          <InboxIcon size={16} />
          <span className="dot" />
        </button>
      </div>

      <div className="side-section-label">
        <ChevronDown size={12} /> Favorites
      </div>
      <div className="side-item active">
        <span className="emoji">🎓</span> Course Plan
      </div>
      <div className="side-item">
        <span className="emoji">📚</span> Library
      </div>
      <div className="side-item">
        <span className="emoji">💡</span> Help <span className="notif" />
      </div>

      <div className="side-section-label">
        <ChevronDown size={12} /> Shared
      </div>
      <div className="side-item">
        <span className="emoji">🎓</span> Course Plan
      </div>
      <div className="side-item">
        <span className="emoji">📚</span> Library
      </div>
      <div className="side-item">
        <span className="emoji">💡</span> Help
      </div>

      <button className="side-new">
        <PlusIcon size={15} /> New
      </button>

      <div className="side-section-label" style={{ paddingTop: 18 }}>
        <ChevronRight size={12} /> Private
      </div>
      <div className="side-item">
        <BookIcon size={15} /> Semester Notes
      </div>
      <div className="side-item">
        <StarIcon size={15} /> Watchlist
      </div>
      <div className="side-item">
        <HelpIcon size={15} /> Study Group
      </div>

      <div className="side-footer">
        <b>{stats.total}</b> courses · <span className="mauve">{stats.done}</span> done ·{' '}
        <b>{stats.inProgress}</b> in progress · {stats.notStarted} queued
      </div>
    </aside>
  )
}

export { COLLABORATORS, DotsIcon }
