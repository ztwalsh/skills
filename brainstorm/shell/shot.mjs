#!/usr/bin/env node
// Screenshots each idea in a pass, so the builder and the checker can see what was built.
//
//   node playground/shell/shot.mjs <slug> [--pass <n>] [--thumbs] [--only <id>]
//
// Writes, in each idea's folder:
//   shots/desktop.png   1440 x 900, the first screen only (not the full page)
//   shots/phone.png     390 x 844 at 2x, the first screen only: what a person sees on opening it
//   shots/<name>-phone.png   the same phone shot for each of the idea's "states"
//                       ({ "day-one": "?state=day-one" }), opened with that query added
//   thumb.png           1440 x 1440, with --thumbs, chosen by the first rule that applies:
//     1. the page has a .w-frame--phone (a phone wireframe): every phone frame, whole, fitted
//        into the square on the kit's ground, so the bottom of the phone is never cropped
//     2. the idea, or else its pass, has "thumbFrom": "phone": the phone screenshot, whole,
//        fitted into the square on the shell's paper (from playground/shell-tokens.css)
//     3. otherwise: the top of the page at 720 wide, filling the square
//
// The pass defaults to the latest. An idea's `url` is opened as is when it is http(s), and
// resolved against playground/ when it is relative, the same way the shell's viewer resolves it.
// Ideas with neither are skipped.
//
// Uses Playwright when it can find it (the project, this folder, the global npm root, NODE_PATH).
// Adds no dependencies. Exits 2 when no browser is available, 1 when an idea failed to load.

import { execSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { delimiter, dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const playground = resolve(here, '..')

// ── arguments ────────────────────────────────────────────────────────────────────
const argv = process.argv.slice(2)
const flag = (name) => argv.includes(name)
const value = (name) => {
  const i = argv.indexOf(name)
  return i >= 0 ? argv[i + 1] : undefined
}
const slug = argv.find((a, i) => !a.startsWith('--') && !['--pass', '--only'].includes(argv[i - 1]))
if (!slug) {
  console.log('usage: node playground/shell/shot.mjs <slug> [--pass <n>] [--thumbs] [--only <id>]')
  process.exit(1)
}
const thumbs = flag('--thumbs')
const only = value('--only')

const file = join(playground, slug, 'brainstorm.json')
if (!existsSync(file)) {
  console.log(`error    no brainstorm at ${relative(process.cwd(), file)}`)
  process.exit(1)
}
const b = JSON.parse(readFileSync(file, 'utf8'))
const passes = Array.isArray(b.passes) ? b.passes : []
const n = value('--pass') ? Number(value('--pass')) : passes.at(-1)?.n
const pass = passes.find((p) => p.n === n)
if (!pass) {
  console.log(`error    ${slug} has no pass ${value('--pass') ?? ''}`.trimEnd())
  process.exit(1)
}
const ideas = (pass.ideas ?? []).filter((i) => !only || i.id === only)
if (!ideas.length) {
  console.log(`error    pass ${n} has no idea${only ? ` "${only}"` : 's'}`)
  process.exit(1)
}

// ── what to open ─────────────────────────────────────────────────────────────────
function target(idea) {
  const u = String(idea.url ?? '').trim()
  if (!u) return null
  if (/^https?:\/\//i.test(u)) return u
  if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return null // the shell refuses other schemes too
  return new URL(u.replace(/^\.\//, ''), pathToFileURL(playground + '/')).href
}

// ── find Playwright without adding it to the project ─────────────────────────────
function npmRoot() {
  try {
    return execSync('npm root -g', { stdio: ['ignore', 'pipe', 'ignore'], timeout: 5000 }).toString().trim()
  } catch {
    return ''
  }
}
async function loadPlaywright() {
  // a require rooted in a folder searches that folder's node_modules and its parents';
  // a node_modules folder itself is searched by rooting in its parent
  const roots = [process.cwd(), here]
  const libs = [npmRoot(), ...(process.env.NODE_PATH ?? '').split(delimiter)].filter(Boolean)
  for (const lib of libs) roots.push(dirname(lib))
  for (const name of ['playwright', 'playwright-core']) {
    for (const root of roots) {
      let entry
      try {
        entry = createRequire(join(root, 'noop.js')).resolve(name)
      } catch {
        continue
      }
      const mod = await import(pathToFileURL(entry).href)
      const chromium = mod.chromium ?? mod.default?.chromium
      if (chromium) return chromium
    }
  }
  return null
}

const NO_BROWSER =
  'no browser: Playwright with Chromium was not found. Take the same screenshots with the browser tool ' +
  'this session has (1440x900 and 390x844 into each idea\'s shots/), or say in the report that they were not taken.'

const chromium = await loadPlaywright()
if (!chromium) {
  console.log(NO_BROWSER)
  process.exit(2)
}
let browser
try {
  browser = await chromium.launch()
} catch {
  try {
    browser = await chromium.launch({ channel: 'chrome' })
  } catch (e) {
    console.log(NO_BROWSER)
    console.log(`         (${String(e.message).split('\n')[0]})`)
    process.exit(2)
  }
}

// ── shoot ────────────────────────────────────────────────────────────────────────
const VIEWS = [
  { name: 'desktop', out: 'shots/desktop.png', viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  { name: 'phone', out: 'shots/phone.png', viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
]
const THUMB = { name: 'thumb', out: 'thumb.png', viewport: { width: 720, height: 720 }, deviceScaleFactor: 2 }
const KIT_GROUND = '#f7f7f6' // --w-wash in wire.css, the ground wire frames sit on

// the shell's paper, so a thumbnail that does not fill its square sits in the grid without a box
function shellPaper() {
  try {
    const css = readFileSync(join(playground, 'shell-tokens.css'), 'utf8')
    const get = (name) => (new RegExp(`${name}\\s*:\\s*([^;]+);`).exec(css) || [])[1]?.trim()
    let v = get('--paper')
    for (let i = 0; i < 4 && v && /^var\(/.test(v); i++) v = get(/^var\(\s*(--[\w-]+)/.exec(v)[1])
    if (v && /^(#[0-9a-f]{3,8}|rgba?\([^)]*\)|[a-z]+)$/i.test(v)) return v
  } catch {}
  return '#131312'
}

// places a png (at 2x) whole and centred in the 720 square, on a ground
async function fitIntoSquare(png, ground, path, { inset, radius }) {
  const context = await browser.newContext({ viewport: THUMB.viewport, deviceScaleFactor: 2 })
  try {
    const page = await context.newPage()
    const src = `data:image/png;base64,${png.toString('base64')}`
    await page.setContent(
      `<body style="margin:0;width:720px;height:720px;display:grid;place-items:center;background:${ground}">` +
        `<img id="i" src="${src}" style="display:block;border-radius:${radius}px"></body>`,
    )
    await page.evaluate(async (box) => {
      const img = document.getElementById('i')
      await img.decode()
      const w = img.naturalWidth / 2, h = img.naturalHeight / 2
      const k = Math.min(box / w, box / h)
      img.style.width = `${w * k}px`
      img.style.height = `${h * k}px`
    }, 720 - 2 * inset)
    mkdirSync(dirname(path), { recursive: true })
    await page.screenshot({ path })
  } finally {
    await context.close()
  }
}

async function shootThumb(url, idea, path) {
  // 1. a phone wireframe: the frames, whole
  const context = await browser.newContext({ viewport: THUMB.viewport, deviceScaleFactor: 2, reducedMotion: 'reduce' })
  let frames = null
  try {
    const page = await context.newPage()
    await page.goto(url, { waitUntil: 'load', timeout: 20000 })
    await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {})
    await page.evaluate(() => document.fonts?.ready).catch(() => {})
    await page.waitForTimeout(250)
    const box = await page.evaluate(() => {
      const els = [...document.querySelectorAll('.w-frame--phone')]
      if (!els.length) return null
      const rs = els.map((e) => e.getBoundingClientRect())
      const x = Math.min(...rs.map((r) => r.left)) + scrollX, y = Math.min(...rs.map((r) => r.top)) + scrollY
      return { x, y, width: Math.max(...rs.map((r) => r.right)) + scrollX - x, height: Math.max(...rs.map((r) => r.bottom)) + scrollY - y }
    })
    if (box) frames = await page.screenshot({ clip: box, fullPage: true })
    else if (thumbFrom(idea) !== 'phone') {
      // 3. the top of the page at 720 wide
      mkdirSync(dirname(path), { recursive: true })
      await page.screenshot({ path })
      return 'top'
    }
  } finally {
    await context.close()
  }
  if (frames) {
    await fitIntoSquare(frames, KIT_GROUND, path, { inset: 24, radius: 0 })
    return 'phone frame'
  }
  // 2. the phone screenshot, whole
  const phone = VIEWS.find((v) => v.name === 'phone')
  const pc = await browser.newContext({ viewport: phone.viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' })
  let png
  try {
    const page = await pc.newPage()
    await page.goto(url, { waitUntil: 'load', timeout: 20000 })
    await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {})
    await page.evaluate(() => document.fonts?.ready).catch(() => {})
    await page.waitForTimeout(250)
    png = await page.screenshot()
  } finally {
    await pc.close()
  }
  await fitIntoSquare(png, shellPaper(), path, { inset: 24, radius: 20 })
  return 'phone'
}
const thumbFrom = (idea) => idea.thumbFrom ?? pass.thumbFrom ?? 'top'

// the idea's url with a state's query added; a key already in the url is replaced
function withQuery(url, query) {
  const u = new URL(url)
  for (const [k, v] of new URLSearchParams(query)) u.searchParams.set(k, v)
  return u.href
}
const statesOf = (idea) =>
  (idea.states && typeof idea.states === 'object' && !Array.isArray(idea.states) ? Object.entries(idea.states) : [])
    .filter(([k, v]) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(k) && typeof v === 'string' && v.startsWith('?')) // sync.mjs reports the rest

async function shoot(url, view, path) {
  const context = await browser.newContext({
    viewport: view.viewport,
    deviceScaleFactor: view.deviceScaleFactor,
    isMobile: view.isMobile ?? false,
    hasTouch: view.hasTouch ?? false,
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e.message).split('\n')[0]))
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 20000 })
    await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {})
    await page.evaluate(() => document.fonts?.ready).catch(() => {})
    await page.waitForTimeout(250)
    const overflow = await page.evaluate(() => {
      const el = document.scrollingElement || document.documentElement
      return el.scrollWidth > el.clientWidth ? el.scrollWidth - el.clientWidth : 0
    })
    mkdirSync(dirname(path), { recursive: true })
    await page.screenshot({ path })
    return { errors, overflow }
  } finally {
    await context.close()
  }
}

let shot = 0
let skipped = 0
let failed = 0
const warnings = []
const thumbsToSet = []
const pad = Math.max(...ideas.map((i) => String(i.id).length))

for (const idea of ideas) {
  const id = String(idea.id).padEnd(pad)
  const url = target(idea)
  if (!idea.dir) { console.log(`skip     ${id}  no "dir"`); skipped++; continue }
  if (!url) { console.log(`skip     ${id}  no http(s) or relative "url" to open`); skipped++; continue }
  const dir = join(playground, slug, idea.dir)
  const made = []
  const pageErrors = new Set()
  try {
    for (const view of VIEWS) {
      const { errors, overflow } = await shoot(url, view, join(dir, view.out))
      made.push(view.out)
      for (const e of errors) pageErrors.add(e)
      if (view.name === 'phone' && overflow) warnings.push(`${idea.id}: scrolls sideways on a phone (${overflow}px too wide)`)
    }
    const phone = VIEWS.find((v) => v.name === 'phone')
    for (const [name, query] of statesOf(idea)) {
      const out = `shots/${name}-phone.png`
      const { errors, overflow } = await shoot(withQuery(url, query), phone, join(dir, out))
      made.push(out)
      for (const e of errors) pageErrors.add(e)
      if (overflow) warnings.push(`${idea.id}: ${name} scrolls sideways on a phone (${overflow}px too wide)`)
    }
    if (thumbs) made.push(`${THUMB.out} (${await shootThumb(url, idea, join(dir, THUMB.out))})`)
    for (const e of pageErrors) warnings.push(`${idea.id}: page error: ${e}`)
    console.log(`shot     ${id}  ${made.join(', ')}`)
    shot++
    if (thumbs) thumbsToSet.push(`${idea.id}: "thumb": "${join(idea.dir, THUMB.out)}"`)
  } catch (e) {
    const hint = /^https?:/.test(url) ? ' (is the dev server running?)' : ''
    console.log(`failed   ${id}  ${String(e.message).split('\n')[0]}${hint}`)
    failed++
  }
}
await browser.close()

for (const w of warnings) console.log(`warning  ${w}`)
for (const t of thumbsToSet) console.log(`thumb    ${t}`)
console.log(
  `${slug} pass ${n}: shot ${shot}, skipped ${skipped}, failed ${failed}; ` +
    `${warnings.length} warning${warnings.length === 1 ? '' : 's'}`,
)
if (warnings.length) console.log('Page errors and sideways scrolling are craft failures: fix them before the check.')
process.exit(failed ? 1 : 0)
