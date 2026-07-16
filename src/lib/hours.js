// 営業時間の判定ユーティリティ（日本時間基準）

const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

// 毎日同じ営業時間
export function daily(open, close) {
  const v = [open, close]
  return { sun: v, mon: v, tue: v, wed: v, thu: v, fri: v, sat: v }
}

// 平日(月-金)と土日祝で営業時間が異なる場合
export function weekdayWeekend(weekday, weekend) {
  return { sun: weekend, mon: weekday, tue: weekday, wed: weekday, thu: weekday, fri: weekday, sat: weekend }
}

function jstParts(date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Tokyo',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(date)
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]))
  const dayIndex = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(map.weekday)
  const minutes = Number(map.hour) * 60 + Number(map.minute)
  return { dayIndex, minutes }
}

// schedule = { sun:[open,close], mon:[...], ... } 形式（HH:MM文字列）
// 戻り値: true=営業中 / false=営業時間外 / null=データなし
export function isOpenNow(schedule, atDate = new Date()) {
  if (!schedule) return null
  const { dayIndex, minutes } = jstParts(atDate)
  const range = schedule[DAY_KEYS[dayIndex]]
  if (!range) return null
  const [open, close] = range
  return minutes >= toMinutes(open) && minutes < toMinutes(close)
}

// 本日の営業開始・終了時刻を分換算で返す（進捗バー計算用）
export function getTodayRange(schedule, atDate = new Date()) {
  if (!schedule) return null
  const { dayIndex } = jstParts(atDate)
  const range = schedule[DAY_KEYS[dayIndex]]
  if (!range) return null
  const [openText, closeText] = range
  return { openMin: toMinutes(openText), closeMin: toMinutes(closeText), openText, closeText }
}

// 日本時間での「現在時刻」を0時からの分数で返す
export function nowMinutesJst(atDate = new Date()) {
  return jstParts(atDate).minutes
}
