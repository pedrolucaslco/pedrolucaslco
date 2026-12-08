// Pure helpers: localisation, token interpolation, date formatting.
import type { L, Lang, Profile } from './schema.ts'

export function loc<T extends { pt: unknown; en: unknown }>(value: T, lang: Lang): T['pt'] {
  return value[lang]
}

const MONTHS: Record<Lang, string[]> = {
  pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
}

export function formatYearMonth(ym: string, lang: Lang): string {
  const [y, m] = ym.split('-').map(Number)
  return lang === 'pt' ? `${MONTHS.pt[m - 1]} ${y}` : `${MONTHS.en[m - 1]} ${y}`
}

export function formatPeriod(start: string, end: string | null, lang: Lang): string {
  const to = end ? formatYearMonth(end, lang) : lang === 'pt' ? 'o momento' : 'Present'
  return `${formatYearMonth(start, lang)} – ${to}`
}

/** Whole years elapsed since YYYY-MM (computed at build time). */
export function yearsSince(ym: string, now = new Date()): number {
  const [y, m] = ym.split('-').map(Number)
  let years = now.getUTCFullYear() - y
  if (now.getUTCMonth() + 1 < m) years -= 1
  return Math.max(0, years)
}

/** Replaces {users} {schools} {designYears} {devYears} using the verified facts. */
export function fmt(text: string, facts: Profile['facts'], lang: Lang): string {
  const users = lang === 'pt' ? `${facts.users / 1000} mil` : facts.users.toLocaleString('en-US')
  const tokens: Record<string, string> = {
    users,
    schools: String(facts.schools),
    designYears: String(yearsSince(facts.designSince)),
    devYears: String(yearsSince(facts.devSince)),
  }
  return text.replace(/\{(\w+)\}/g, (whole, key: string) => tokens[key] ?? whole)
}

export type { L }
