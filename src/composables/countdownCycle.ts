// 春节（农历正月初一）日期表，均为 Asia/Shanghai 日期。
// 农历日期无法用公历公式推算，Intl 的 chinese 日历实现与官方历书
// 也存在偏差（例如把 2027 年春节算到 2 月 7 日，官方为 2 月 6 日），
// 因此使用查表；表外年份钳制到最近一年，届时扩表即可。
const CHINESE_NEW_YEAR_DATES: Record<number, string> = {
  2026: '2026-02-17',
  2027: '2027-02-06',
  2028: '2028-01-26',
  2029: '2029-02-13',
  2030: '2030-02-03',
  2031: '2031-01-23',
  2032: '2032-02-11',
  2033: '2033-01-31',
  2034: '2034-02-19',
  2035: '2035-02-08',
  2036: '2036-01-28',
}

// 春节庆祝状态保留到正月十五（元宵）结束，之后滚动到下一年
const CELEBRATION_DAYS = 15
const DAY_MS = 24 * 60 * 60 * 1000

export interface CountdownCycle {
  /** 本轮倒计时对应的年份 */
  year: number
  /** 元旦目标时间（ISO 8601，Asia/Shanghai） */
  newYearTarget: string
  /** 春节目标时间（ISO 8601，Asia/Shanghai） */
  chineseNewYearTarget: string
}

/**
 * 根据当前时间确定本轮倒计时（元旦 + 春节）的年份与目标时间。
 *
 * 同一轮内：元旦前倒计时元旦，元旦后、春节前倒计时春节，
 * 春节后保留庆祝状态到元宵结束，随后自动滚动到下一年，
 * 无需每年手动改配置。
 */
export function getCountdownCycle(now: Date = new Date()): CountdownCycle {
  const years = Object.keys(CHINESE_NEW_YEAR_DATES).map(Number)
  const minYear = Math.min(...years)
  const maxYear = Math.max(...years)

  // 以 Asia/Shanghai 的年份为准，与目标时间的 +08:00 对齐
  const shanghaiYear = Number(
    new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Shanghai', year: 'numeric' }).format(now),
  )

  let year = Math.min(Math.max(shanghaiYear, minYear), maxYear)

  const chineseNewYear = CHINESE_NEW_YEAR_DATES[year] as string
  const celebrationEnd = Date.parse(`${chineseNewYear}T00:00:00+08:00`) + CELEBRATION_DAYS * DAY_MS
  if (now.getTime() >= celebrationEnd && year < maxYear) {
    year += 1
  }

  return {
    year,
    newYearTarget: `${year}-01-01T00:00:00+08:00`,
    chineseNewYearTarget: `${CHINESE_NEW_YEAR_DATES[year]}T00:00:00+08:00`,
  }
}
