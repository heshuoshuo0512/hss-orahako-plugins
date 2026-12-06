import type { ObservableSource, ScheduleEffectiveSnapshot, ScheduleEntry } from "@orahako/sdk"

let cachedTimeZoneKey: string | undefined
let cachedClockFormatter: Intl.DateTimeFormat | undefined

function getClockFormatter(timeZone: string | undefined): Intl.DateTimeFormat {
  const key = timeZone ?? "__default__"
  if (!cachedClockFormatter || cachedTimeZoneKey !== key) {
    cachedClockFormatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
    cachedTimeZoneKey = key
  }
  return cachedClockFormatter
}

export function resolveNextCourse(
  { allEntries, calendar }: ScheduleEffectiveSnapshot,
  now: Date
): ScheduleEntry | undefined {
  if (!allEntries.length) return undefined
  const clock = getClockFormatter(calendar?.timeZone).formatToParts(now)
  const parts = Object.fromEntries(clock.map(({ type, value }) => [type, value]))
  const today = `${parts.year}-${parts.month}-${parts.day}`
  const weekday = new Date(today).getUTCDay() || 7
  const minute = Number(parts.hour) * 60 + Number(parts.minute)
  let next: ScheduleEntry | undefined
  let nextMinute = Infinity

  for (const course of allEntries) {
    if (course.sourceId !== "timetable" || course.category !== "course" || !course.sections || !course.time) continue
    const isToday = course.date
      ? course.date === today
      : course.weekDay === weekday && calendar?.currentWeek !== undefined &&
        course.weekList?.includes(calendar.currentWeek)
    const start = course.time.startMinute
    if (isToday && start > minute && start < nextMinute) {
      next = course
      nextMinute = start
    }
  }
  return next
}

// The host exposes dated grid cells, but normal-mode course buttons do not
// expose occurrence IDs. Match the host cell's row/column without reading labels.
const GRID_COURSE = 'button:is([class*="bg-schedule-"], [class~="bg-accent"])'

export function trackNextCourse(
  outlet: HTMLElement,
  source: ObservableSource<ScheduleEffectiveSnapshot>
): () => void {
  let marked: HTMLElement[] = []
  let frame: number | undefined
  let next = resolveNextCourse(source.getSnapshot(), new Date())
  const paint = () => {
    frame = undefined
    for (const tile of marked) delete tile.dataset.nbNextCourse
    marked = []
    if (!next?.sections) return
    const date = next.date
    const col = String(next.weekDay + 1)
    const week = source.getSnapshot().calendar?.currentWeek
    for (const grid of outlet.querySelectorAll<HTMLElement>("[data-schedule-grid]")) {
      if (!date && grid.dataset.scheduleGrid !== String(week)) continue
      const cells = grid.querySelectorAll<HTMLElement>(`[data-schedule-section="${next.sections.startSection}"]`)
      let row: string | undefined
      for (const cell of cells) {
        if (cell.style.gridColumnStart !== col || (date && cell.dataset.scheduleDate !== date)) continue
        row = cell.style.gridRowStart
        break
      }
      if (!row) continue
      for (const tile of grid.querySelectorAll<HTMLElement>(`:scope > ${GRID_COURSE}`)) {
        if (tile.style.gridColumnStart !== col || tile.style.gridRowStart !== row) continue
        tile.dataset.nbNextCourse = ""
        marked.push(tile)
      }
    }
  }
  const requestPaint = () => {
    frame ??= requestAnimationFrame(paint)
  }
  const update = () => {
    const candidate = resolveNextCourse(source.getSnapshot(), new Date())
    if (candidate === next) return
    next = candidate
    requestPaint()
  }
  const observer = new MutationObserver(requestPaint)
  observer.observe(outlet, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["data-schedule-grid", "data-schedule-date", "data-schedule-section", "style"],
  })
  const unsubscribe = source.subscribe(update)
  const interval = window.setInterval(update, 15_000)
  paint()

  return () => {
    observer.disconnect()
    unsubscribe()
    window.clearInterval(interval)
    if (frame !== undefined) cancelAnimationFrame(frame)
    for (const tile of marked) delete tile.dataset.nbNextCourse
  }
}
