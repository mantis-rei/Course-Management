// ─────────────────────────────────────────────────────────────
// UnboundCMS — constants, seed data & helpers
// Palette: E9C5A2 (sand) · C092AD (mauve) · 09251C (deep green)
// ─────────────────────────────────────────────────────────────

export const STATUSES = [
  'To-do',
  'Not started',
  'In progress',
  'Complete',
  'Done',
]

export const STATUS_META = {
  'To-do':       { dot: '#8b8b8b', bg: 'rgba(139,139,139,0.16)', fg: '#c9c9c4' },
  'Not started': { dot: '#9a9a94', bg: 'rgba(154,154,148,0.16)', fg: '#bdbdb6' },
  'In progress': { dot: '#E9C5A2', bg: 'rgba(233,197,162,0.16)', fg: '#E9C5A2' },
  'Complete':    { dot: '#C092AD', bg: 'rgba(192,146,173,0.18)', fg: '#DDB4CB' },
  'Done':        { dot: '#7fc8a9', bg: 'rgba(127,200,169,0.15)', fg: '#8fd9b8' },
}

export const TYPES = {
  Standard:   { bg: 'rgba(127,200,169,0.15)', fg: '#8fd9b8', dot: '#7fc8a9' },
  'New Program': { bg: 'rgba(233,197,162,0.16)', fg: '#E9C5A2', dot: '#E9C5A2' },
}

export const SEMESTERS = ['Fall 2024', 'Spring 2025', 'Summer 2025', 'Fall 2025', 'Spring 2026']

export const uid = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8)

// Seed catalogue — mirrors the student's Notion "Course Plan" board.
export const SEED_COURSES = [
  { code: 'APMAT 885', name: 'Applied Mathematics',                type: 'Standard',    semester: 'Fall 2024',   credits: 3, score: 88.5,  enrolled: true,  status: 'Done' },
  { code: 'ACCT 832',  name: 'Principles of Accounting I',         type: 'Standard',    semester: 'Fall 2024',   credits: 3, score: 91.2,  enrolled: true,  status: 'Done' },
  { code: 'STAT 822',  name: 'Statistics for Research',            type: 'Standard',    semester: 'Fall 2024',   credits: 3, score: 84.0,  enrolled: true,  status: 'Done' },
  { code: 'ENGL 9124', name: 'Academic Writing for Graduate Study',type: 'Standard',    semester: 'Fall 2024',   credits: 3, score: 90.0,  enrolled: true,  status: 'Complete' },
  { code: 'RELT 823',  name: 'Bible Doctrines',                    type: 'Standard',    semester: 'Fall 2024',   credits: 4, score: 95.5,  enrolled: true,  status: 'Done' },
  { code: 'EDUC 710',  name: 'Foundations of Educational Research',type: 'Standard',    semester: 'Spring 2025', credits: 3, score: 87.3,  enrolled: true,  status: 'Done' },
  { code: 'PSYC 645',  name: 'Human Development & Learning',       type: 'Standard',    semester: 'Spring 2025', credits: 3, score: 82.6,  enrolled: true,  status: 'Complete' },
  { code: 'MGT 815',   name: 'Organizational Leadership',          type: 'Standard',    semester: 'Spring 2025', credits: 3, score: 93.1,  enrolled: true,  status: 'Done' },
  { code: 'THEO 901',  name: 'History of Christian Thought',       type: 'Standard',    semester: 'Spring 2025', credits: 4, score: 89.8,  enrolled: true,  status: 'Done' },
  { code: 'COMM 820',  name: 'Communication Theory & Criticism',   type: 'Standard',    semester: 'Summer 2025', credits: 3, score: 90.4,  enrolled: true,  status: 'Done' },
  { code: 'LITR 733',  name: 'World Literature Seminar',           type: 'Standard',    semester: 'Summer 2025', credits: 3, score: 86.2,  enrolled: true,  status: 'Complete' },
  { code: 'PHIL 810',  name: 'Ethics & Public Life',               type: 'Standard',    semester: 'Summer 2025', credits: 3, score: null,  enrolled: true,  status: 'In progress' },
  { code: 'INSY 8022', name: 'Digital Computer Fundamentals',      type: 'New Program', semester: 'Fall 2025',   credits: 4, score: null,  enrolled: true,  status: 'In progress' },
  { code: 'INSY 8130', name: 'Database Design and Modeling',       type: 'New Program', semester: 'Fall 2025',   credits: 3, score: null,  enrolled: true,  status: 'In progress' },
  { code: 'INSY 8210', name: 'Programming for Information Systems',type: 'New Program', semester: 'Fall 2025',   credits: 3, score: null,  enrolled: false, status: 'Not started' },
  { code: 'INSY 8340', name: 'Systems Analysis & Design',          type: 'New Program', semester: 'Fall 2025',   credits: 3, score: null,  enrolled: false, status: 'Not started' },
  { code: 'INSY 8450', name: 'Network & Cloud Infrastructure',     type: 'New Program', semester: 'Spring 2026', credits: 4, score: null,  enrolled: false, status: 'Not started' },
  { code: 'INSY 8560', name: 'Information Security & Assurance',   type: 'New Program', semester: 'Spring 2026', credits: 3, score: null,  enrolled: false, status: 'To-do' },
  { code: 'CAPS 899',  name: 'Capstone Project in Information Systems', type: 'New Program', semester: 'Spring 2026', credits: 4, score: null, enrolled: false, status: 'To-do' },
].map((c) => ({
  ...c,
  id: uid() + c.code.replace(/\s/g, ''),
  notes: '',
  createdAt: Date.now(),
}))

// Importable catalogue for courses not yet on the plan.
export const IMPORTABLE = [
  { code: 'DATA 860', name: 'Data Visualization & Storytelling', type: 'Standard',    semester: 'Fall 2025',   credits: 3 },
  { code: 'MGMT 930', name: 'Strategic IT Management',           type: 'New Program', semester: 'Spring 2026', credits: 3 },
  { code: 'HIST 805', name: 'Modern World History',              type: 'Standard',    semester: 'Summer 2025', credits: 4 },
  { code: 'ARTS 720', name: 'Creative Media Production',         type: 'Standard',    semester: 'Fall 2025',   credits: 3 },
  { code: 'LAW 880',  name: 'Cyberlaw & Digital Policy',         type: 'New Program', semester: 'Spring 2026', credits: 3 },
]

export function newCourse(partial = {}) {
  return {
    id: uid(),
    code: '',
    name: '',
    type: 'Standard',
    semester: SEMESTERS[SEMESTERS.length - 1],
    credits: 3,
    score: null,
    enrolled: false,
    status: 'Not started',
    notes: '',
    createdAt: Date.now(),
    ...partial,
  }
}

// CSV import — expects headers containing any of:
// code,name,type,semester,credits,score,enrolled,status
export function parseCSV(text) {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
  if (!lines.length) return { rows: [], errors: [] }

  const splitLine = (line) => {
    const out = []
    let cur = '', inQ = false
    for (let i = 0; i < line.length; i++) {
      const ch = line[i]
      if (ch === '"') inQ = !inQ
      else if (ch === ',' && !inQ) { out.push(cur.trim()); cur = '' }
      else cur += ch
    }
    out.push(cur.trim())
    return out
  }

  const header = splitLine(lines[0]).map((h) => h.toLowerCase().replace(/[^a-z]/g, ''))
  const idx = (...names) => {
    for (const n of names) {
      const i = header.findIndex((h) => h === n || h.includes(n))
      if (i !== -1) return i
    }
    return -1
  }

  const colCode = idx('code', 'coursecode')
  const colName = idx('name', 'title', 'course')
  const colType = idx('type')
  const colSem = idx('semester', 'term')
  const colCr = idx('credits', 'credit')
  const colScore = idx('score', 'grade')
  const colEnr = idx('enrolled')
  const colStatus = idx('status')

  if (colCode === -1 && colName === -1) {
    return { rows: [], errors: ['CSV must have at least a "code" or "name" column.'] }
  }

  const rows = []
  const errors = []
  lines.slice(1).forEach((line, i) => {
    const cells = splitLine(line)
    const get = (ix) => (ix >= 0 ? (cells[ix] ?? '').replace(/^"|"$/g, '') : '')
    const code = get(colCode)
    const name = get(colName)
    if (!code && !name) {
      errors.push(`Row ${i + 2}: skipped (no code or name).`)
      return
    }
    const statusRaw = get(colStatus)
    const status = STATUSES.find((s) => s.toLowerCase() === statusRaw.toLowerCase()) || 'Not started'
    const typeRaw = get(colType)
    const type = Object.keys(TYPES).find((t) => t.toLowerCase() === typeRaw.toLowerCase()) || 'Standard'
    const enrRaw = get(colEnr).toLowerCase()
    rows.push(
      newCourse({
        code: code.toUpperCase(),
        name,
        type,
        semester: get(colSem) || SEMESTERS[SEMESTERS.length - 1],
        credits: Number(get(colCr)) || 3,
        score: get(colScore) === '' ? null : Number(get(colScore)),
        enrolled: ['true', 'yes', '1', 'x'].includes(enrRaw),
        status,
      })
    )
  })
  return { rows, errors }
}

export function toCSV(courses) {
  const head = 'Code,Name,Type,Semester,Credits,Score,Enrolled,Status'
  const esc = (v) => {
    const s = v == null ? '' : String(v)
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
  }
  const body = courses
    .map((c) =>
      [c.code, c.name, c.type, c.semester, c.credits, c.score, c.enrolled, c.status]
        .map(esc)
        .join(',')
    )
    .join('\n')
  return `${head}\n${body}`
}
