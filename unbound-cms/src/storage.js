import { useEffect, useState } from 'react'
import { SEED_COURSES } from './data'

const KEY = 'unboundcms.courses.v1'

export function loadCourses() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    /* corrupted storage — fall back to seed */
  }
  return SEED_COURSES
}

export function useCourses() {
  const [courses, setCourses] = useState(loadCourses)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(courses))
    } catch {
      /* storage full / unavailable */
    }
  }, [courses])

  return [courses, setCourses]
}
