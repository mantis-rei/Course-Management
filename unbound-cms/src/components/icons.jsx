// Minimal inline SVG icon set (Notion-style, stroke-based)
const I = ({ size = 16, children, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...rest}
  >
    {children}
  </svg>
)

export const SearchIcon = (p) => (
  <I {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></I>
)
export const InboxIcon = (p) => (
  <I {...p}><path d="M22 12h-6l-2 3h-4l-2-3H2" /><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" /></I>
)
export const HomeIcon = (p) => (
  <I {...p}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M9 22V12h6v10" /></I>
)
export const ChevronDown = (p) => (
  <I {...p}><path d="m6 9 6 6 6-6" /></I>
)
export const ChevronRight = (p) => (
  <I {...p}><path d="m9 18 6-6-6-6" /></I>
)
export const PlusIcon = (p) => (
  <I {...p}><path d="M12 5v14M5 12h14" /></I>
)
export const StarIcon = (p) => (
  <I {...p}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></I>
)
export const LinkIcon = (p) => (
  <I {...p}><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></I>
)
export const ShareIcon = (p) => (
  <I {...p}><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><path d="m16 6-4-4-4 4" /><path d="M12 2v13" /></I>
)
export const DotsIcon = (p) => (
  <I {...p} strokeWidth="2.4"><circle cx="5" cy="12" r="0.6" /><circle cx="12" cy="12" r="0.6" /><circle cx="19" cy="12" r="0.6" /></I>
)
export const FilterIcon = (p) => (
  <I {...p}><path d="M22 3H2l8 9.46V19l4 2v-8.54z" /></I>
)
export const SortIcon = (p) => (
  <I {...p}><path d="M11 5h10M11 9h7M11 13h4" /><path d="m3 17 3 3 3-3" /><path d="M6 4v16" /></I>
)
export const TableIcon = (p) => (
  <I {...p}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M3 15h18M9 3v18" /></I>
)
export const LayersIcon = (p) => (
  <I {...p}><path d="m12 2 10 5-10 5L2 7z" /><path d="m2 12 10 5 10-5" /><path d="m2 17 10 5 10-5" /></I>
)
export const GalleryIcon = (p) => (
  <I {...p}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></I>
)
export const CommentIcon = (p) => (
  <I {...p}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></I>
)
export const TrashIcon = (p) => (
  <I {...p}><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></I>
)
export const ImportIcon = (p) => (
  <I {...p}><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M4 21h16" /></I>
)
export const ExportIcon = (p) => (
  <I {...p}><path d="M12 15V3" /><path d="m7 8 5-5 5 5" /><path d="M4 21h16" /></I>
)
export const CheckIcon = (p) => (
  <I {...p} strokeWidth="2.4"><path d="m4 12 5 5L20 6" /></I>
)
export const XIcon = (p) => (
  <I {...p}><path d="M18 6 6 18M6 6l12 12" /></I>
)
export const BookIcon = (p) => (
  <I {...p}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></I>
)
export const HelpIcon = (p) => (
  <I {...p}><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" /></I>
)
export const EditIcon = (p) => (
  <I {...p}><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z" /></I>
)
