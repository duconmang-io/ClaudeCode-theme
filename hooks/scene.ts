// The backdrop: squared paper with colored signals running along the grid lines,
// like the background of duconmang.io.vn. Pure vector, animated with CSS.

const W = 1440
const H = 900
const CELL = 40

const GREEN = '#1FA968'
const RED = '#E5484D'
const ORANGE = '#F08A24'

type Streak = { dir: 'r' | 'l' | 'd'; at: number; color: string; dur: number; delay: number }

// Same rhythm as the site: streaks on every few grid lines, each its own speed.
const STREAKS: Streak[] = [
  { dir: 'r', at: 160, color: GREEN, dur: 11, delay: -2 },
  { dir: 'l', at: 360, color: RED, dur: 14, delay: -7 },
  { dir: 'r', at: 520, color: ORANGE, dur: 12, delay: -4 },
  { dir: 'l', at: 680, color: GREEN, dur: 16, delay: -10 },
  { dir: 'r', at: 840, color: RED, dur: 13, delay: -1 },
  { dir: 'd', at: 240, color: ORANGE, dur: 10, delay: -3 },
  { dir: 'd', at: 560, color: GREEN, dur: 12, delay: -8 },
  { dir: 'd', at: 920, color: RED, dur: 11, delay: -5 },
  { dir: 'd', at: 1240, color: ORANGE, dur: 14, delay: -1 },
]

type Pt = [number, number]
type Dot = { color: string; dur: number; delay: number; path: [Pt, Pt, Pt]; turnAt: number }

// Glowing dots that run along a line, turn a corner, and leave.
const DOTS: Dot[] = [
  { color: RED, dur: 9, delay: -2, turnAt: 45, path: [[-20, 280], [520, 280], [520, H + 20]] },
  { color: GREEN, dur: 11, delay: -6, turnAt: 40, path: [[W + 20, 640], [880, 640], [880, -20]] },
  { color: ORANGE, dur: 10, delay: -4, turnAt: 50, path: [[1040, -20], [1040, 480], [-20, 480]] },
  { color: GREEN, dur: 13, delay: -9, turnAt: 55, path: [[W + 20, 200], [1200, 200], [1200, H + 20]] },
  { color: RED, dur: 12, delay: -5, turnAt: 40, path: [[160, H + 20], [160, 400], [W + 20, 400]] },
]

const COLORS = [GREEN, RED, ORANGE]
const key = (c: string) => c.slice(1)

function gradients(): string {
  return COLORS.map(c => {
    const k = key(c)
    return (
      `<linearGradient id="r${k}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c}" stop-opacity="0"/><stop offset="1" stop-color="${c}"/></linearGradient>` +
      `<linearGradient id="l${k}" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="${c}" stop-opacity="0"/><stop offset="1" stop-color="${c}"/></linearGradient>` +
      `<linearGradient id="d${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity="0"/><stop offset="1" stop-color="${c}"/></linearGradient>` +
      `<radialGradient id="h${k}"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`
    )
  }).join('')
}

function streaks(): { css: string; svg: string } {
  let css = ''
  let svg = ''
  STREAKS.forEach((s, i) => {
    const name = `s${i}`
    // Resting place (no motion): somewhere along its line, so the still look is finished.
    const rest = ((i * 7 + 3) % 30) * CELL
    let from: string
    let to: string
    let shape: string
    if (s.dir === 'd') {
      from = `translateY(${-80 - rest}px)`
      to = `translateY(${H + 20 - rest}px)`
      shape = `<rect x="${s.at - 1.5}" y="${rest}" width="3" height="64" rx="1.5" fill="url(#d${key(s.color)})"/>`
    } else {
      const start = s.dir === 'r' ? -80 : W + 20
      const end = s.dir === 'r' ? W + 20 : -80
      from = `translateX(${start - rest}px)`
      to = `translateX(${end - rest}px)`
      shape = `<rect x="${rest}" y="${s.at - 1.5}" width="64" height="3" rx="1.5" fill="url(#${s.dir}${key(s.color)})"/>`
    }
    css += `@keyframes ${name}{from{transform:${from}}to{transform:${to}}}.${name}{animation:${name} ${s.dur}s linear ${s.delay}s infinite}`
    svg += `<g class="sg ${name}">${shape}</g>`
  })
  return { css, svg }
}

function dots(): { css: string; svg: string } {
  let css = ''
  let svg = ''
  DOTS.forEach((d, i) => {
    const name = `p${i}`
    const [a, b, c] = d.path
    // Rest at the corner, the point where it turns.
    const [rx, ry] = b
    const t = (x: number, y: number) => `translate(${x - rx}px,${y - ry}px)`
    css +=
      `@keyframes ${name}{0%{transform:${t(a[0], a[1])}}${d.turnAt}%{transform:${t(b[0], b[1])}}100%{transform:${t(c[0], c[1])}}}` +
      `.${name}{animation:${name} ${d.dur}s linear ${d.delay}s infinite}`
    svg +=
      `<g class="sg ${name}"><circle cx="${rx}" cy="${ry}" r="14" fill="url(#h${key(d.color)})"/>` +
      `<circle cx="${rx}" cy="${ry}" r="5" fill="${d.color}"/></g>`
  })
  return { css, svg }
}

function build(): string {
  const s = streaks()
  const d = dots()
  const style =
    `.bg{fill:#F7F6F2}.ln{stroke:#1D2433;stroke-opacity:.07}.sg{opacity:.85}` +
    `@media (prefers-color-scheme: dark){.bg{fill:#1A2030}.ln{stroke:#ECEAE4;stroke-opacity:.09}.sg{opacity:.9}}` +
    s.css +
    d.css
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">` +
    `<style>${style}</style>` +
    `<defs>` +
    `<pattern id="grid" width="${CELL}" height="${CELL}" patternUnits="userSpaceOnUse">` +
    `<path class="ln" d="M${CELL} 0H0V${CELL}" fill="none" stroke-width="1"/></pattern>` +
    gradients() +
    `</defs>` +
    `<!-- paper -->` +
    `<rect class="bg" x="-200" y="-200" width="${W + 400}" height="${H + 400}"/>` +
    `<rect x="-200" y="-200" width="${W + 400}" height="${H + 400}" fill="url(#grid)"/>` +
    `<!-- signals -->` +
    s.svg +
    d.svg +
    `</svg>`
  )
}

export const SCENE = build()
