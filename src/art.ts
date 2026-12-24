export type Face = {
  skin?: 0 | 1
  hair: 0 | 1 | 2 | 3
  style: 'bob' | 'curls' | 'short' | 'bald' | 'bun' | 'long' | 'cap' | 'part' | 'round' | 'crop' | 'tail'
  shirt: 0 | 1 | 2 | 3
  glasses?: 'square' | 'round'
  beard?: 'full' | 'lip'
  tie?: boolean
  rings?: boolean
  old?: boolean
  hidden?: boolean
}

export type Place = 'office' | 'desk' | 'kitchen' | 'hall' | 'tunnel' | 'doorway' | 'cafe' | 'meeting' | 'fire' | 'storage' | 'hearing' | 'press' | 'tv'

export const size = { w: 180, h: 96, face: 40 }

const shades = ['#c9d6a0', '#93a865', '#2f4a26', '#10210f']

const brush = (g: CanvasRenderingContext2D, dx = 0, dy = 0) => {
  const box = (x: number, y: number, w: number, h: number, c: number) => {
    g.fillStyle = shades[c]
    g.fillRect(x + dx, y + dy, w, h)
  }
  const oval = (cx: number, cy: number, rx: number, ry: number, c: number, from = -ry, to = ry) => {
    for (let y = from; y <= to; y++) {
      const a = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((ry + 0.4) * (ry + 0.4)))))
      box(cx - a, cy + y, a * 2 + 1, 1, c)
    }
  }
  return { box, oval }
}
type Brush = ReturnType<typeof brush>

function head({ box, oval }: Brush, f: Face, talk: boolean) {
  const skin = f.hidden ? 3 : (f.skin ?? 0)
  const hair = f.hidden ? 3 : f.hair
  const line = 3
  const under = skin === 0 ? 1 : 2
  if (f.style === 'bob') {
    oval(20, 15, 13, 13, 3); oval(20, 15, 12, 12, hair)
    box(7, 16, 27, 10, 3); box(8, 16, 25, 10, hair)
  }
  if (f.style === 'curls') {
    oval(20, 16, 15, 14, hair); oval(9, 24, 6, 7, hair); oval(31, 24, 6, 7, hair); oval(12, 7, 5, 4, hair); oval(27, 6, 6, 4, hair)
  }
  if (f.style === 'long') {
    oval(20, 14, 13, 12, 3); oval(20, 14, 12, 11, hair); box(7, 15, 27, 20, 3); box(8, 15, 25, 20, hair)
  }
  if (f.style === 'round') { oval(20, 13, 15, 12, 3); oval(20, 13, 14, 11, hair) }
  if (f.style === 'bun') { oval(20, 4, 6, 4, 3); oval(20, 4, 5, 3, hair); oval(20, 15, 12, 11, 3); oval(20, 15, 11, 10, hair) }
  if (f.style === 'tail') { oval(20, 14, 12, 11, 3); oval(20, 14, 11, 10, hair); box(31, 14, 5, 16, 3); box(31, 15, 4, 14, hair) }
  box(16, 28, 9, 8, skin); box(16, 30, 9, 2, under)
  if (f.style !== 'curls' && f.style !== 'long' && f.style !== 'bob') { box(9, 18, 2, 5, skin); box(30, 18, 2, 5, skin); box(9, 21, 1, 2, under); box(31, 21, 1, 2, under) }
  oval(20, 20, 9, 11, skin)
  if (f.style === 'bob') { box(11, 9, 19, 4, hair); box(12, 13, 10, 1, hair); if (hair === 1) { box(14, 10, 8, 1, 0); box(24, 8, 5, 1, 0) } }
  if (f.style === 'curls') { box(12, 9, 17, 4, hair); box(12, 13, 5, 1, hair); box(24, 13, 5, 1, hair); box(15, 6, 6, 1, hair === 3 ? 2 : 0) }
  if (f.style === 'long') { box(11, 9, 8, 5, hair); box(22, 9, 8, 5, hair); box(10, 14, 3, 4, hair); box(28, 14, 3, 4, hair); box(19, 5, 2, 5, 3) }
  if (f.style === 'round') { oval(20, 11, 11, 4, hair); box(9, 12, 3, 7, hair); box(29, 12, 3, 7, hair) }
  if (f.style === 'bun') { box(11, 9, 19, 3, hair); box(11, 12, 3, 4, hair); box(27, 12, 3, 4, hair) }
  if (f.style === 'tail') { box(11, 9, 19, 3, hair); box(11, 12, 12, 2, hair) }
  if (f.style === 'short' || f.style === 'part' || f.style === 'crop') {
    const top = f.style === 'crop' ? 5 : 8
    oval(20, 13, 11, top, 3, -top, 0); oval(20, 13, 10, top - 1, hair, 1 - top, 0)
    box(10, 12, 2, 7, hair); box(29, 12, 2, 7, hair)
    if (f.style === 'part') { box(12, 13, 13, 2, hair); box(24, 7, 1, 6, 3) }
    if (f.style === 'short') { box(12, 13, 4, 1, hair); box(25, 13, 4, 1, hair) }
  }
  if (f.style === 'bald') { box(10, 15, 2, 5, hair); box(29, 15, 2, 5, hair); box(15, 11, 6, 1, skin === 0 ? 1 : 0) }
  if (f.style === 'cap') { oval(20, 12, 11, 8, 3, -8, 1); box(9, 12, 23, 2, 3); box(5, 13, 14, 2, 3); box(17, 6, 7, 4, 1) }
  const coat = f.hidden ? 3 : f.shirt
  box(3, 35, 35, 7, 3); box(7, 34, 27, 1, 3); box(4, 36, 33, 6, coat); box(8, 35, 25, 1, coat)
  box(16, 33, 9, 4, skin)
  if (f.hidden) return
  const collar = coat === 0 ? 1 : 0
  box(13, 35, 4, 3, collar); box(24, 35, 4, 3, collar); box(17, 37, 7, 1, collar)
  if (f.tie) { box(19, 37, 3, 5, coat === 3 ? 1 : 3) }
  const pale = skin === 1 && f.old
  box(14, 17, 4, 1, hair === 0 && skin === 0 ? 2 : line); box(23, 17, 4, 1, hair === 0 && skin === 0 ? 2 : line)
  box(15, 19, 2, 2, line); box(24, 19, 2, 2, line)
  box(20, 22, 2, 2, under)
  if (f.old) { box(13, 24, 2, 1, pale ? 2 : under); box(26, 24, 2, 1, pale ? 2 : under); box(15, 13, 10, 1, under) }
  if (f.beard === 'full') { box(12, 24, 17, 4, hair); oval(20, 26, 8, 6, hair, 0, 5) }
  if (f.beard) box(15, 24, 11, 2, hair)
  if (talk) { box(17, 26, 7, 3, 3); box(18, 26, 5, 1, 0) } else box(17, 27, 7, 1, f.beard === 'full' && hair === 3 ? 0 : 3)
  if (f.glasses) {
    const g = [[12, 17], [22, 17]]
    for (const [x, y] of g) { box(x, y, 7, 1, 3); box(x, y + 4, 7, 1, 3); box(x, y + 1, 1, 3, 3); box(x + 6, y + 1, 1, 3, 3) }
    box(19, 18, 3, 1, 3)
    if (f.glasses === 'round') for (const [x, y] of g) { box(x, y, 1, 1, skin); box(x + 6, y, 1, 1, skin); box(x, y + 4, 1, 1, skin); box(x + 6, y + 4, 1, 1, skin) }
  }
  if (f.rings) { box(10, 24, 2, 2, 3); box(29, 24, 2, 2, 3) }
}

export function drawFace(g: CanvasRenderingContext2D, f: Face, talk: boolean) {
  brush(g).box(0, 0, 40, 40, f.hidden || f.skin === 1 || f.hair === 3 ? (f.skin === 1 ? 0 : 1) : 2)
  head(brush(g), f, talk)
}

type Spot = [x: number, y: number]
type Set = { back: (b: Brush) => void; front?: (b: Brush) => void; spots: Spot[] }

const wall = ({ box }: Brush, floor = 70, c = 1) => { box(0, 0, 180, 96, c); box(0, floor, 180, 96 - floor, 2); box(0, floor - 3, 180, 3, 0); box(0, floor - 4, 180, 1, 3) }
const dome = ({ box, oval }: Brush, x: number, y: number, night = false) => {
  box(x, y, 48, 50, 3); box(x + 3, y + 3, 42, 44, night ? 2 : 0)
  const c = night ? 1 : 2
  box(x + 3, y + 40, 42, 7, night ? 3 : 1); oval(x + 24, y + 29, 10, 10, c, -10, 0); box(x + 23, y + 14, 3, 6, c); box(x + 13, y + 29, 23, 2, c); box(x + 15, y + 31, 19, 9, c)
  for (let i = 0; i < 5; i++) box(x + 17 + i * 4, y + 33, 1, 6, night ? 3 : 0)
  box(x + 23, y, 2, 50, 3); box(x, y + 22, 48, 2, 3); box(x - 2, y + 50, 52, 3, 3)
}
const books = ({ box }: Brush, x: number, y: number, rows = 3) => {
  box(x, y, 44, rows * 20 + 4, 3)
  for (let s = 0; s < rows; s++) {
    box(x + 3, y + 3 + s * 20, 38, 17, 2)
    let at = x + 4
    for (const [w, h, c] of [[4, 14, 0], [3, 12, 1], [5, 15, 3], [4, 13, 1], [3, 15, 0], [6, 11, 1], [4, 14, 0]]) { const k = (c + s) % 4; box(at, y + 20 + s * 20 - h, w, h, k === 2 ? 1 : k); at += w + 1 }
  }
}
const table = ({ box }: Brush, x: number, y: number, w: number) => { box(x, y, w, 5, 3); box(x + 2, y, w - 4, 1, 0); box(x + 4, y + 5, w - 8, 96 - y, 3); box(x + 7, y + 8, w - 14, 96 - y, 2) }
const paper = ({ box }: Brush, x: number, y: number) => { box(x, y, 24, 5, 0); box(x + 2, y + 1, 14, 1, 3); box(x + 2, y + 3, 9, 1, 2) }
const lamp = ({ box }: Brush, x: number, y: number) => { box(x, y, 14, 3, 3); box(x + 6, y - 16, 2, 16, 3); box(x, y - 22, 14, 7, 0); box(x, y - 16, 14, 1, 3) }
const door = ({ box }: Brush, x: number, y: number) => { box(x, y, 38, 96 - y, 3); box(x + 3, y + 3, 32, 96 - y, 2); box(x + 7, y + 8, 24, 18, 0); box(x + 29, y + 38, 3, 4, 0) }
const phone = ({ box }: Brush, x: number, y: number) => { box(x, y + 4, 20, 8, 3); box(x - 1, y, 22, 4, 3); box(x + 6, y + 6, 8, 4, 1) }
const boxes = ({ box }: Brush, x: number, y: number, n: number) => { for (let i = 0; i < n; i++) { const o = i % 2 * 2; box(x + o, y - i * 14, 26, 14, 3); box(x + 1 + o, y + 1 - i * 14, 24, 12, i % 2 ? 0 : 1); box(x + 9 + o, y + 4 - i * 14, 8, 2, 3) } }

const sets: Record<Place, Set> = {
  office: {
    back: b => { wall(b); dome(b, 8, 5); books(b, 132, 5); b.box(74, 6, 26, 18, 3); b.box(76, 8, 22, 14, 0); b.oval(87, 15, 5, 4, 1); b.box(65, 28, 48, 50, 3); b.box(68, 31, 42, 44, 2) },
    front: b => { table(b, 20, 74, 122); paper(b, 48, 69); lamp(b, 24, 74) },
    spots: [[69, 34], [124, 32]],
  },
  desk: {
    back: b => { wall(b); b.box(14, 8, 60, 44, 3); b.box(16, 10, 56, 40, 0); for (let i = 0; i < 7; i++) b.box(20 + (i % 3) * 18, 14 + Math.floor(i / 3) * 12, 14, 9, i % 2 ? 1 : 2); door(b, 134, 12) },
    front: b => { table(b, 4, 74, 128); b.box(24, 50, 34, 23, 3); b.box(27, 53, 28, 16, 0); b.box(30, 56, 16, 1, 2); b.box(30, 59, 21, 1, 2); b.box(30, 62, 12, 1, 2); b.box(38, 73, 6, 2, 3); phone(b, 100, 62); paper(b, 68, 70) },
    spots: [[132, 34], [84, 32]],
  },
  kitchen: {
    back: b => { wall(b, 70, 2); dome(b, 14, 8, true); b.box(86, 6, 80, 22, 3); b.box(88, 8, 24, 18, 1); b.box(114, 8, 24, 18, 1); b.box(140, 8, 24, 18, 1); b.box(130, 40, 40, 56, 3); b.box(132, 42, 36, 20, 0); b.box(132, 64, 36, 32, 0); b.box(160, 48, 2, 8, 3) },
    front: b => { table(b, 14, 74, 106); b.box(30, 65, 9, 9, 0); b.box(39, 67, 3, 4, 0); phone(b, 72, 62) },
    spots: [[84, 32], [128, 32]],
  },
  hall: {
    back: b => { b.box(0, 0, 180, 96, 1); b.box(0, 72, 180, 24, 0); for (let i = 0; i < 6; i++) b.box(i * 36 - 8, 72, 18, 24, 1); for (const x of [6, 60, 156]) { b.box(x, 0, 16, 72, 0); b.box(x + 12, 0, 4, 72, 2); b.box(x - 3, 0, 22, 6, 3); b.box(x - 3, 68, 22, 5, 3) } b.box(28, 16, 26, 56, 3); b.box(31, 19, 20, 53, 2); b.box(84, 12, 22, 28, 3); b.box(86, 14, 18, 24, 0); b.oval(95, 24, 5, 6, 2); b.box(88, 32, 14, 6, 2) },
    spots: [[82, 54], [128, 54]],
  },
  tunnel: {
    back: b => { b.box(0, 0, 180, 96, 2); b.box(0, 12, 180, 56, 1); for (let i = 0; i < 9; i++) { b.box(i * 22, 12, 1, 56, 2); } b.box(0, 38, 180, 1, 2); b.box(0, 3, 180, 3, 0); b.box(0, 8, 180, 1, 3); b.box(0, 68, 180, 4, 3); b.box(0, 72, 180, 24, 0); for (let i = 0; i < 8; i++) b.box(i * 24 + 4, 84, 12, 2, 2); b.box(20, 22, 44, 14, 3); b.box(22, 24, 40, 10, 0); b.box(26, 28, 24, 2, 3); b.box(50, 26, 2, 6, 3); b.box(52, 28, 2, 2, 3) },
    spots: [[90, 54], [134, 54]],
  },
  doorway: {
    back: b => { wall(b); books(b, 6, 5); b.box(74, 4, 62, 92, 3); b.box(79, 9, 52, 87, 0); b.box(79, 70, 52, 26, 1); b.box(96, 16, 18, 14, 1) },
    front: b => { table(b, 0, 78, 66); paper(b, 10, 73); b.box(44, 69, 9, 9, 0) },
    spots: [[85, 54], [136, 54]],
  },
  cafe: {
    back: b => { b.box(0, 0, 180, 96, 0); for (let i = 0; i < 5; i++) { b.box(i * 38 - 4, 0, 3, 66, 2); b.box(i * 38, 4, 30, 58, 1) } b.box(0, 66, 180, 30, 2); b.oval(46, 34, 16, 14, 2); b.box(45, 40, 3, 28, 3); b.box(36, 60, 22, 10, 3) },
    front: b => { table(b, 50, 78, 120); b.box(70, 68, 10, 10, 0); b.box(80, 70, 3, 5, 0); b.box(140, 68, 10, 10, 3); b.box(142, 68, 6, 1, 1) },
    spots: [[90, 38], [132, 38]],
  },
  meeting: {
    back: b => { wall(b); b.box(26, 8, 66, 40, 3); b.box(28, 10, 62, 36, 0); b.box(36, 20, 5, 22, 2); b.box(46, 30, 5, 12, 2); b.box(33, 42, 50, 1, 3); b.box(60, 16, 22, 2, 1); b.oval(150, 18, 9, 9, 3); b.oval(150, 18, 7, 7, 0); b.box(150, 13, 1, 6, 3); b.box(150, 18, 5, 1, 3) },
    front: b => { table(b, 8, 76, 164); paper(b, 40, 71); paper(b, 128, 71) },
    spots: [[86, 36], [44, 36]],
  },
  fire: {
    back: b => { b.box(0, 0, 180, 96, 1); for (let i = 0; i < 6; i++) b.box(0, 8 + i * 11, 180, 1, 2); b.box(0, 70, 180, 26, 2); b.box(10, 16, 74, 54, 3); b.box(13, 19, 68, 51, 2); b.box(18, 30, 58, 26, 0); b.box(22, 34, 20, 11, 3); b.box(48, 34, 24, 11, 1); b.box(18, 50, 58, 3, 3); b.oval(30, 60, 7, 7, 3); b.oval(64, 60, 7, 7, 3); b.box(112, 8, 58, 14, 0); b.box(116, 12, 50, 2, 3); b.box(116, 16, 34, 2, 3) },
    front: b => { for (let i = 0; i < 5; i++) { b.oval(14 + i * 38, 92, 9, 8, 3); b.box(4 + i * 38, 95, 21, 1, 3) } },
    spots: [[96, 42], [136, 42]],
  },
  storage: {
    back: b => { b.box(0, 0, 180, 96, 2); b.box(0, 72, 180, 24, 3); b.box(88, 0, 2, 10, 3); b.box(82, 10, 14, 5, 0); for (const x of [6, 36, 146]) boxes(b, x, 66, 4) },
    front: b => { boxes(b, 58, 80, 1); boxes(b, 150, 82, 1); paper(b, 60, 76) },
    spots: [[90, 48], [116, 48]],
  },
  hearing: {
    back: b => { b.box(0, 0, 180, 96, 2); for (let i = 0; i < 8; i++) b.box(i * 24, 0, 2, 50, 3); b.oval(90, 14, 11, 11, 3); b.oval(90, 14, 9, 9, 0); b.oval(90, 14, 4, 5, 1); b.box(0, 50, 180, 6, 3) },
    front: b => { b.box(0, 66, 180, 30, 3); b.box(0, 66, 180, 2, 1); for (let i = 0; i < 6; i++) { b.box(6 + i * 30, 72, 24, 24, 2); b.box(10 + i * 30, 60, 1, 7, 3); b.box(9 + i * 30, 58, 3, 3, 0) } b.box(76, 62, 28, 6, 0); b.box(80, 64, 20, 1, 3) },
    spots: [[70, 26], [124, 26]],
  },
  press: {
    back: b => { b.box(0, 0, 180, 96, 1); b.box(0, 72, 180, 24, 0); for (const x of [20, 144]) { b.box(x, 0, 16, 72, 0); b.box(x + 12, 0, 4, 72, 2) } b.box(56, 8, 68, 64, 3); b.box(59, 11, 31, 61, 2); b.box(91, 11, 30, 61, 2) },
    front: b => { for (const [x, y] of [[8, 66], [40, 74], [118, 72], [150, 64]]) { b.box(x, y, 20, 12, 3); b.oval(x + 10, y + 6, 4, 4, 0); b.oval(x + 10, y + 6, 2, 2, 2); b.box(x + 4, y + 12, 12, 30, 3) } b.box(88, 80, 3, 16, 3); b.box(84, 72, 11, 8, 3) },
    spots: [[70, 34], [120, 34]],
  },
  tv: {
    back: b => { b.box(0, 0, 180, 96, 2); b.box(18, 3, 144, 86, 3); b.box(23, 8, 134, 72, 0); for (let i = 0; i < 8; i++) { const h = 30 + (i * 13) % 22; b.box(26 + i * 16, 80 - h, 11, h, 1) } b.box(26, 11, 14, 9, 3); b.box(31, 13, 5, 1, 0); b.box(31, 15, 5, 1, 0); b.box(31, 17, 5, 1, 0); b.box(31, 13, 1, 3, 0); b.box(35, 13, 1, 5, 0) },
    front: b => { b.box(18, 80, 144, 9, 3); b.box(148, 83, 4, 3, 1); b.box(155, 83, 4, 3, 0); for (let y = 8; y < 80; y += 4) b.box(23, y, 134, 0, 1) },
    spots: [[70, 39]],
  },
}

export function drawStage(g: CanvasRenderingContext2D, place: Place, people: Face[], caller: Face | undefined, talking: Face | null) {
  const set = sets[place]
  const b = brush(g)
  set.back(b)
  people.slice(0, set.spots.length).forEach((f, i) => {
    const [x, y] = set.spots[i]
    brush(g, x, y).box(4, 42, 33, 96 - y - 42, f.shirt)
    head(brush(g, x, y), f, talking === f)
  })
  set.front?.(b)
  if (caller) {
    b.box(122, 6, 50, 52, 3); b.box(124, 8, 46, 48, 0)
    const c = brush(g, 127, 11)
    c.box(0, 0, 40, 42, caller.hidden ? 1 : caller.skin === 1 ? 0 : caller.hair === 3 ? 1 : 2)
    head(c, caller, talking === caller)
    b.box(114, 58, 4, 4, 3); b.box(118, 54, 4, 4, 3)
  }
}
