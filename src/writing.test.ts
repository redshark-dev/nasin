import { expect, test } from 'vitest'
import { pointsOf, toPath, under, type Point } from './writing'

const square = ['M200 200V800H800V200H200']

test('a tap leaves a dot', () => {
  expect(toPath([[10.4, 20.6]])).toBe('M10 21L10 21')
})

test('reads every kind of path command', () => {
  expect(pointsOf(['M1 2H3V4L5 6 7 8C1 1 2 2 3 3', 'M9 9'])).toEqual([[1, 2], [3, 2], [3, 4], [5, 6], [7, 8], [1, 1], [2, 2], [3, 3], [9, 9]])
})

test('the sign goes where the learner wrote, in the same size', () => {
  const half: Point[][] = [[[100, 100], [400, 100]], [[100, 400], [400, 400]]]
  const { x, y, scale } = under(half, square)
  expect(scale).toBe(0.5)
  expect([200 * scale + x, 200 * scale + y, 800 * scale + x, 800 * scale + y]).toEqual([100, 100, 400, 400])
})

test('the shape of the sign stays the same when the drawing is too narrow', () => {
  const { x, scale } = under([[[450, 200], [550, 800]]], square)
  expect(scale).toBe(1)
  expect(x).toBe(0)
})

test('a dot or an empty card still shows a readable sign', () => {
  expect(under([[[500, 500]]], square).scale).toBe(0.4)
  expect(under([], square)).toEqual({ x: 0, y: 0, scale: 1 })
})
