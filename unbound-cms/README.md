# 🎓 UnboundCMS

**UnboundCMS** is a Notion-inspired course management system that helps students
import every course they need to enroll in, then track and control their progress
through their whole programme — enrolled / in-progress / not-started / done.

Built with **React + Vite**. Palette: sand `#E9C5A2` · mauve `#C092AD` · deep green `#09251C`.

## Quick start

```bash
cd unbound-cms
npm install
npm run dev      # → http://localhost:5173
npm run build    # production bundle in dist/
```

## Features (v0.1)

- **Course Plan database** seeded from the student's Notion page (~19 courses:
  APMAT 885, ACCT 832, INSY 8022, STAT 822, ENGL 9124, RELT 823 …)
- **Three views**: `All Courses` (table), `By Semester` (grouped), `Gallery` (cards)
- **Import**: drag-and-drop or paste CSV (Notion/Excel/registrar exports) with live
  preview + validation, plus pick courses from the programme catalogue
- **Export** the whole plan back to CSV
- **Inline editing**: toggle the *Enrolled* checkbox, change the color-coded
  *Status* pill (To-do / Not started / In progress / Complete / Done), click a score
  cell to edit it
- **"Status is" filter** with multi-select, *Clear selection*, and an orange
  **Save for everyone** button that shows unsaved-view-changes state
- **Sorting** (default: Semester ascending) on any column
- **Search** across code / name / semester
- **Dashboard stats**: completion %, enrolled-now, credits earned vs planned, average score
- **Persistence** via `localStorage` — your plan survives reloads
- Type pills: green **Standard**, yellow/sand **New Program**; comment badges on courses with notes

## Project structure

```
unbound-cms/
├── index.html
├── vite.config.js
└── src/
    ├── main.jsx              # entry
    ├── App.jsx               # layout, state, views, toolbar
    ├── data.js               # statuses, types, seed courses, CSV parse/export
    ├── storage.js            # localStorage persistence hook
    ├── styles.css            # dark theme (E9C5A2 / C092AD / 09251C)
    └── components/
        ├── Sidebar.jsx       # workspace, favorites, shared sections
        ├── CourseTable.jsx   # table view + sort logic + row menus
        ├── GalleryView.jsx   # card view
        ├── Pills.jsx         # status/type pills, filter & sort dropdowns
        ├── Modals.jsx        # course editor + import dialog
        └── icons.jsx         # inline SVG icon set
```

## Roadmap (planned next)

- Per-course detail pages with assignments & deadlines
- Grade calculator weighted by credits
- Calendar / timetable integration, notifications for enrollment windows
- Real collaboration (shared spaces, comments, presence) and accounts
- PDF transcript export, GPA tracking per term
