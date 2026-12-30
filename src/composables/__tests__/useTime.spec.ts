import { describe, expect, it } from 'vitest'
import { calculateTimeLeft } from '../useTime'

describe('calculateTimeLeft', () => {
  const now = Date.parse('2026-12-31T00:00:00+08:00')

  it('decomposes the remaining time', () => {
    const target = Date.parse('2027-01-02T03:04:05+08:00')
    expect(calculateTimeLeft(target, now)).toEqual({
      total: target - now,
      days: 2,
      hours: 3,
      minutes: 4,
      seconds: 5,
      isArrived: false,
    })
  })

  it('reports arrival at and after the target', () => {
    expect(calculateTimeLeft(now, now).isArrived).toBe(true)
    expect(calculateTimeLeft(now - 1000, now)).toEqual({
      total: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isArrived: true,
    })
  })

  it('forces arrival when requested', () => {
    const target = Date.parse('2027-01-01T00:00:00+08:00')
    expect(calculateTimeLeft(target, now, true).isArrived).toBe(true)
  })
})
