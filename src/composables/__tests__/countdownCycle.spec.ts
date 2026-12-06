import { describe, expect, it } from 'vitest'
import { getCountdownCycle } from '../countdownCycle'

describe('getCountdownCycle', () => {
  it('rolls over to the next year once the celebration period has passed', () => {
    // 2026 年元旦、春节均已过去，年底应倒计时 2027 年
    const cycle = getCountdownCycle(new Date('2026-12-06T12:00:00+08:00'))
    expect(cycle.year).toBe(2027)
    expect(cycle.newYearTarget).toBe('2027-01-01T00:00:00+08:00')
    expect(cycle.chineseNewYearTarget).toBe('2027-02-06T00:00:00+08:00')
  })

  it('keeps the current cycle between New Year and Chinese New Year', () => {
    const cycle = getCountdownCycle(new Date('2027-01-15T12:00:00+08:00'))
    expect(cycle.year).toBe(2027)
    expect(cycle.chineseNewYearTarget).toBe('2027-02-06T00:00:00+08:00')
  })

  it('keeps the celebration state until the Lantern Festival ends', () => {
    // 2027 年春节 2 月 6 日，元宵为 2 月 20 日
    expect(getCountdownCycle(new Date('2027-02-06T00:00:00+08:00')).year).toBe(2027)
    expect(getCountdownCycle(new Date('2027-02-20T23:59:59+08:00')).year).toBe(2027)
    expect(getCountdownCycle(new Date('2027-02-21T00:00:00+08:00')).year).toBe(2028)
  })

  it('uses the Asia/Shanghai year at the year boundary', () => {
    // UTC 2026-12-31 16:30 已是上海时间 2027-01-01 00:30
    const cycle = getCountdownCycle(new Date('2026-12-31T16:30:00Z'))
    expect(cycle.year).toBe(2027)
  })

  it('clamps to the last known year beyond the date table', () => {
    const cycle = getCountdownCycle(new Date('2040-06-01T12:00:00+08:00'))
    expect(cycle.year).toBe(2036)
    expect(cycle.chineseNewYearTarget).toBe('2036-01-28T00:00:00+08:00')
  })
})
