export type Point = [x: number, y: number]

/** A tap without moving still leaves a dot. */
export const toPath = (points: Point[]) => `M${[...points, points.at(-1)!].map((point) => point.map(Math.round).join(' ')).join('L')}`

function box(points: Point[]) {
  const xs = points.map(([x]) => x)
  const ys = points.map(([, y]) => y)
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  return { x: (left + right) / 2, y: (top + bottom) / 2, size: Math.max(right - left, bottom - top) }
}

/** Every point that shapes the paths, which may use M, L, H, V and C. */
export function pointsOf(paths: string[]) {
  const points: Point[] = []
  for (const [, command, rest] of paths.join('').matchAll(/([MLHVC])([^MLHVC]*)/g)) {
    const numbers = rest!.trim().split(/\s+/).map(Number)
    const [x, y] = points.at(-1) ?? [0, 0]
    if (command === 'H') points.push([numbers[0]!, y])
    else if (command === 'V') points.push([x, numbers[0]!])
    else for (let i = 0; i < numbers.length; i += 2) points.push([numbers[i]!, numbers[i + 1]!])
  }
  return points
}

/** Moves and scales a sign to where the learner wrote, so that small or shifted handwriting can be compared. */
export function under(ink: Point[][], sign: string[]) {
  if (!ink.length) return { x: 0, y: 0, scale: 1 }
  const drawn = box(ink.flat())
  const model = box(pointsOf(sign))
  const scale = Math.min(1.25, Math.max(0.4, drawn.size / model.size))
  return { x: drawn.x - model.x * scale, y: drawn.y - model.y * scale, scale }
}
