import type { Register } from 'claude-code'

import { PHOTO } from './photo'

type City = { sky: [string, string, string]; far: string; near: string; glow: string; window: string; rain: string; tint: string; seed: number }

const CITIES: Record<string, City> = {
  ember: { sky: ['#1f0a10', '#4a1420', '#8a2b34'], far: '#3a0f1a', near: '#140509', glow: '#ff5a3c', window: '#ffb089', rain: '#f2b4b4', tint: '#1f0a10', seed: 13 },
  nyc: { sky: ['#0d1626', '#1c2b45', '#3a4a66'], far: '#18233a', near: '#0b111d', glow: '#ffb45e', window: '#ffd58a', rain: '#a9c4e8', tint: '#0d1626', seed: 7 },
  tokyo: { sky: ['#140f26', '#2b1b46', '#5a3566'], far: '#251a3d', near: '#0f0a1c', glow: '#ff6fa8', window: '#ff9ccb', rain: '#c9b6f0', tint: '#140f26', seed: 21 },
  paris: { sky: ['#1a1f2b', '#2f3a4a', '#5c6670'], far: '#2a3240', near: '#12161e', glow: '#ffc77a', window: '#ffe0a8', rain: '#b8c6d4', tint: '#1a1f2b', seed: 42 },
}

const rng = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

const photoScene = (): string => {
  const r = rng(99)
  let s = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1600 1067" preserveAspectRatio="xMidYMid slice">`
  s += `<image href="${PHOTO}" width="1600" height="1067" preserveAspectRatio="xMidYMid slice"/>`
  s += `<rect width="1600" height="1067" fill="#2a0508" opacity=".28"/>`
  for (let i = 0; i < 110; i++) {
    const near = i % 3 === 0
    const x = r() * 1700 - 50
    const len = near ? 38 + r() * 20 : 18 + r() * 12
    const dur = near ? 0.7 + r() * 0.25 : 1.1 + r() * 0.5
    s += `<line x1="${x.toFixed(0)}" y1="-70" x2="${(x - len * 0.2).toFixed(0)}" y2="${(-70 + len).toFixed(0)}" stroke="#ffd9d0" stroke-width="${near ? 1.6 : 1}" opacity="${near ? 0.4 : 0.22}" stroke-linecap="round"><animateTransform attributeName="transform" type="translate" from="0 0" to="-70 1200" dur="${dur.toFixed(2)}s" begin="-${(r() * 2).toFixed(2)}s" repeatCount="indefinite"/></line>`
  }
  return s + `</svg>`
}

const car = (body: string, roof: string): string =>
  `<path d="M2,30 Q2,24 10,23 L26,21 L36,9 L64,9 L78,21 L94,24 Q99,26 99,32 L99,38 L2,38 Z" fill="${body}"/>` +
  `<path d="M38,12 L62,12 L72,21 L30,21 Z" fill="${roof}" opacity=".85"/>` +
  `<circle cx="24" cy="38" r="8" fill="#07050f"/><circle cx="24" cy="38" r="3" fill="#2a2440"/>` +
  `<circle cx="76" cy="38" r="8" fill="#07050f"/><circle cx="76" cy="38" r="3" fill="#2a2440"/>`

const carLights = `<polygon points="99,29 230,12 230,46" fill="url(#beam)" opacity=".5"/>` +
  `<rect x="94" y="27" width="6" height="5" rx="2" fill="#fff6d8"/><rect x="1" y="28" width="5" height="5" rx="2" fill="#ff5a78"/>` +
  `<circle cx="3" cy="30" r="9" fill="#ff5a78" opacity=".35" filter="url(#b4)"/>`

const streetScene = (): string => {
  const r = rng(5150)
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">`
  s += `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140d2c"/><stop offset=".5" stop-color="#34205c"/><stop offset=".62" stop-color="#8a4f8f"/><stop offset="1" stop-color="#d98aa8"/></linearGradient>`
  s += `<linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1d45"/><stop offset=".5" stop-color="#171028"/><stop offset="1" stop-color="#0b0716"/></linearGradient>`
  s += `<linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff2cc" stop-opacity=".9"/><stop offset="1" stop-color="#fff2cc" stop-opacity="0"/></linearGradient>`
  s += `<filter id="b4" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4"/></filter><filter id="b10" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="10"/></filter><filter id="b3"><feGaussianBlur stdDeviation="3"/></filter></defs>`
  s += `<rect width="1600" height="900" fill="url(#sky)"/>`
  // far + near buildings
  const row = (base: number, fill: string, minH: number, maxH: number, lit: number, win: string) => {
    let x = -30
    while (x < 1630) {
      const w = 60 + r() * 110, h = minH + r() * (maxH - minH)
      s += `<rect x="${x.toFixed(0)}" y="${(base - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${fill}"/>`
      for (let wy = base - h + 14; wy < base - 12; wy += 24) for (let wx = x + 10; wx < x + w - 14; wx += 20) if (r() < lit) s += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="8" height="11" fill="${win}" opacity="${(0.45 + r() * 0.5).toFixed(2)}"/>`
      x += w + 3
    }
  }
  row(540, '#2a1a50', 90, 230, 0.1, '#ffd9a0')
  row(560, '#170e30', 70, 190, 0.22, '#ff9ecb')
  // sidewalk + road
  s += `<rect y="540" width="1600" height="40" fill="#1d1336"/>`
  s += `<rect y="580" width="1600" height="320" fill="url(#road)"/>`
  s += `<rect y="578" width="1600" height="4" fill="#c58ab6" opacity=".35"/>`
  // lane dashes
  for (let x = 20; x < 1600; x += 150) s += `<rect x="${x}" y="722" width="70" height="5" rx="2" fill="#e9c6ea" opacity=".35"/>`
  // streetlamps with glow + wet reflection streaks
  for (const x of [200, 560, 920, 1280]) {
    s += `<rect x="${x - 3}" y="420" width="6" height="130" fill="#0d0820"/><rect x="${x - 3}" y="420" width="46" height="5" fill="#0d0820"/>`
    s += `<circle cx="${x + 42}" cy="430" r="40" fill="#ffc6e4" opacity=".45" filter="url(#b10)"><animate attributeName="opacity" values=".4;.55;.4" dur="${(5 + r() * 4).toFixed(1)}s" repeatCount="indefinite"/></circle><circle cx="${x + 42}" cy="428" r="6" fill="#fff0f8"/>`
    s += `<rect x="${x + 28}" y="600" width="28" height="270" fill="#ffc6e4" opacity=".16" filter="url(#b10)"/>`
  }
  // cars: lane A (far, leftward, smaller), lane B (near, rightward)
  const cars: [number, number, number, string, string, number, number][] = [
    // y, scale, dir(1 right, -1 left), body, window, duration, begin
    [622, 1.15, -1, '#2c2250', '#6a5a9a', 17, -3],
    [622, 1.15, -1, '#3a2b5c', '#7d6aa8', 19, -12],
    [676, 1.5, 1, '#e8b53a', '#6a5a3a', 13, -2],
    [676, 1.5, 1, '#1c1636', '#5a4a8a', 15, -9],
    [676, 1.6, 1, '#4a3a78', '#8a78c0', 18, -14],
  ]
  for (const [y, k, dir, body, win, dur, begin] of cars) {
    const from = dir === 1 ? -260 : 1860, to = dir === 1 ? 1860 : -260
    const flip = dir === 1 ? '' : ` transform="translate(100 0) scale(-1 1)"`
    const inner = `<g${flip}>${car(body, win)}${carLights}</g>`
    s += `<g transform="translate(0 ${y}) scale(${k})"><g><animateTransform attributeName="transform" type="translate" from="${from} 0" to="${to} 0" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>${inner}</g></g>`
    // reflection
    s += `<g transform="translate(0 ${y + 92 * k}) scale(${k} ${-k * 0.8})" opacity=".22" filter="url(#b3)"><g><animateTransform attributeName="transform" type="translate" from="${from} 0" to="${to} 0" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>${inner}</g></g>`
  }
  // road mist
  s += `<rect y="560" width="1600" height="120" fill="#d98aa8" opacity=".1" filter="url(#b10)"/>`
  // rain
  for (let i = 0; i < 120; i++) {
    const near = i % 3 === 0
    const x = r() * 1700 - 50, len = near ? 40 + r() * 20 : 18 + r() * 12, dur = near ? 0.7 + r() * 0.25 : 1.1 + r() * 0.5
    s += `<line x1="${x.toFixed(0)}" y1="-70" x2="${(x - len * 0.2).toFixed(0)}" y2="${(-70 + len).toFixed(0)}" stroke="#e8d8ff" stroke-width="${near ? 1.6 : 1}" opacity="${near ? 0.42 : 0.24}" stroke-linecap="round"><animateTransform attributeName="transform" type="translate" from="0 0" to="-70 1000" dur="${dur.toFixed(2)}s" begin="-${(r() * 2).toFixed(2)}s" repeatCount="indefinite"/></line>`
  }
  // puddle ripples
  for (let i = 0; i < 10; i++) {
    const x = 100 + r() * 1400, y = 770 + r() * 100, d = (1.6 + r()).toFixed(1), b = `-${(r() * 3).toFixed(1)}s`
    s += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="2" ry="1" fill="none" stroke="#e8d8ff" opacity="0"><animate attributeName="rx" values="2;28" dur="${d}s" begin="${b}" repeatCount="indefinite"/><animate attributeName="ry" values="1;7" dur="${d}s" begin="${b}" repeatCount="indefinite"/><animate attributeName="opacity" values=".5;0" dur="${d}s" begin="${b}" repeatCount="indefinite"/></ellipse>`
  }
  return s + `</svg>`
}

const scene = (c: City): string => {
  const r = rng(c.seed * 977)
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">`
  s += `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.sky[0]}"/><stop offset=".6" stop-color="${c.sky[1]}"/><stop offset="1" stop-color="${c.sky[2]}"/></linearGradient>`
  s += `<linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.sky[2]}" stop-opacity="0"/><stop offset="1" stop-color="${c.sky[2]}" stop-opacity=".55"/></linearGradient></defs>`
  s += `<rect width="1600" height="900" fill="url(#sky)"/>`
  // far + near skyline
  for (const [layer, fill, base, minH, maxH, lit] of [['far', c.far, 640, 120, 330, 0.12], ['near', c.near, 760, 140, 400, 0.3]] as const) {
    let x = -20
    while (x < 1620) {
      const w = 50 + r() * 90
      const h = minH + r() * (maxH - minH)
      s += `<rect x="${x.toFixed(0)}" y="${(base - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h + 200}" fill="${fill}"/>`
      if (layer === 'near' && r() < 0.35) s += `<rect x="${(x + w / 2 - 2).toFixed(0)}" y="${(base - h - 40).toFixed(0)}" width="4" height="40" fill="${fill}"/>`
      for (let wy = base - h + 14; wy < base - 10; wy += 22) {
        for (let wx = x + 10; wx < x + w - 14; wx += 18) {
          if (r() < lit) {
            const d = (3 + r() * 6).toFixed(1)
            s += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="7" height="10" fill="${c.window}" opacity="${(0.5 + r() * 0.5).toFixed(2)}"><animate attributeName="opacity" values=".9;.55;.9" dur="${d}s" begin="-${(r() * 8).toFixed(1)}s" repeatCount="indefinite"/></rect>`
          }
        }
      }
      x += w + 2
    }
  }
  // street glow + fog
  s += `<ellipse cx="800" cy="820" rx="900" ry="120" fill="${c.glow}" opacity=".16"/>`
  s += `<rect y="480" width="1600" height="420" fill="url(#fog)"/>`
  // drifting clouds
  s += `<g opacity=".12" fill="#fff"><ellipse cx="300" cy="120" rx="260" ry="40"><animate attributeName="cx" values="300;380;300" dur="40s" repeatCount="indefinite"/></ellipse><ellipse cx="1150" cy="190" rx="320" ry="50"><animate attributeName="cx" values="1150;1060;1150" dur="55s" repeatCount="indefinite"/></ellipse></g>`
  // rain: slanted streaks falling in two depths
  for (let i = 0; i < 140; i++) {
    const near = i % 3 === 0
    const x = r() * 1700 - 50
    const len = near ? 34 + r() * 18 : 16 + r() * 10
    const dur = near ? 0.75 + r() * 0.25 : 1.2 + r() * 0.5
    const op = near ? 0.38 : 0.2
    s += `<line x1="${x.toFixed(0)}" y1="-60" x2="${(x - len * 0.2).toFixed(0)}" y2="${(-60 + len).toFixed(0)}" stroke="${c.rain}" stroke-width="${near ? 1.6 : 1}" opacity="${op}" stroke-linecap="round"><animateTransform attributeName="transform" type="translate" from="0 0" to="-60 1020" dur="${dur.toFixed(2)}s" begin="-${(r() * 2).toFixed(2)}s" repeatCount="indefinite"/></line>`
  }
  // street ripples
  for (let i = 0; i < 12; i++) {
    const x = 100 + r() * 1400, y = 800 + r() * 80
    s += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="2" ry="1" fill="none" stroke="${c.rain}" opacity="0"><animate attributeName="rx" values="2;26" dur="1.8s" begin="-${(r() * 3).toFixed(1)}s" repeatCount="indefinite"/><animate attributeName="ry" values="1;7" dur="1.8s" begin="-${(r() * 3).toFixed(1)}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".5;0" dur="1.8s" begin="-${(r() * 3).toFixed(1)}s" repeatCount="indefinite"/></ellipse>`
  }
  return s + `</svg>`
}

export const register: Register = on => {
  let city = 'street'
  let isOn = true

  const theme = () => ({ overrideColorScheme: 'dark' as const, backdrop: { scene: `rain-${city}`, glass: { blur: 6, tint: (CITIES[city] ?? CITIES.tokyo).tint, opacity: 0.5 } } })

  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'cozy-rain', description: 'Cozy rain backdrop: /cozy-rain [street|photo|ember|nyc|tokyo|paris|off]' })
    await $.theme.set(theme())
    return next(e)
  })

  on('command.run', { command: 'cozy-rain' }, async ($, e) => {
    let arg = String((e as { args?: string }).args ?? '').trim().toLowerCase()
    const wantPane = arg.startsWith('pane')
    if (wantPane) arg = arg.replace('pane', '').trim()
    if (arg === 'off') {
      isOn = false
      await $.theme.clear()
      return { text: 'Rain off.' }
    }
    if (arg === 'street' || arg === 'photo' || (arg && CITIES[arg])) city = arg
    else if (!arg) { const all = ['street', 'photo', ...Object.keys(CITIES)]; city = all[(all.indexOf(city) + 1) % all.length] }
    else return { text: 'Try street, photo, ember, nyc, tokyo, paris or off.' }
    isOn = true
    await $.theme.set(theme())
    if (wantPane) await $.ui.open({ id: 'rain', title: 'Cozy rain' })
    return { text: `Raining in ${city}.` }
  })

  on('ui.render', { component: 'Pane', requestId: 'rain' }, ($, e) => {
    const { Svg } = $.ui.resolve(e) as unknown as { Svg: (p: object) => unknown }
    return (<Svg source={city === 'photo' ? photoScene() : city === 'street' ? streetScene() : scene(CITIES[city])} alt="Rain falling over a city skyline" width={560} height={315} isInteractive />) as never
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.props.plugin !== 'cozy-rain' || !isOn) return next(e)
    const { Svg } = $.ui.resolve(e) as unknown as { Svg: (p: object) => unknown }
    const c = CITIES[e.props.scene.replace('rain-', '')] ?? CITIES.tokyo
    return (<Svg source={e.props.scene === 'rain-street' || e.props.scene === 'rain-photo' ? streetScene() : scene(c)} alt="Rain falling over a city skyline" width={1600} height={900} isInteractive />) as never
  })
}
