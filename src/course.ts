import { kokanu } from '../content/kokanu/course'
import { tokiPona } from '../content/toki-pona/course'
import { firstCourse } from './store'
import type { Course } from './types'

export const courses: Course[] = [tokiPona, kokanu]

/** Fixed until the app loads again, see `learn` in pages.tsx. */
export const course = courses.find(({ id }) => id === firstCourse) ?? tokiPona
