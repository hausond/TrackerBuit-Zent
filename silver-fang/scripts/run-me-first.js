/**
 * ЗАПУСТИ ЭТО ПЕРЕД ПЕРВЫМ СТАРТОМ:
 *   node scripts/run-me-first.js
 *
 * Создаёт PNG-плейсхолдеры в папке assets/.
 * После создания замени byut_photo.png на настоящее фото Бьют.
 */
'use strict'
const fs   = require('fs')
const path = require('path')
const zlib = require('zlib')

/* ───── CRC32 ───── */
const CRC = (() => {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c
  }
  return (buf) => {
    let c = 0xffffffff
    for (let i = 0; i < buf.length; i++) c = (c >>> 8) ^ t[(c ^ buf[i]) & 0xff]
    return (c ^ 0xffffffff) >>> 0
  }
})()

function chunk(type, data) {
  const tb = Buffer.from(type, 'ascii')
  const lb = Buffer.allocUnsafe(4); lb.writeUInt32BE(data.length)
  const cb = Buffer.allocUnsafe(4); cb.writeUInt32BE(CRC(Buffer.concat([tb, data])))
  return Buffer.concat([lb, tb, data, cb])
}

function makePNG(w, h, r, g, b) {
  const sig  = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
  const ihdr = Buffer.allocUnsafe(13)
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4)
  ihdr[8] = 8; ihdr[9] = 2; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0
  const row = Buffer.allocUnsafe(1 + w * 3)
  row[0] = 0
  for (let x = 0; x < w; x++) { row[1 + x*3] = r; row[2 + x*3] = g; row[3 + x*3] = b }
  const raw = Buffer.concat(Array.from({ length: h }, () => row))
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))])
}

const ASSETS = path.join(__dirname, '..', 'assets')
fs.mkdirSync(ASSETS, { recursive: true })

const files = [
  ['icon.png',       () => makePNG(200, 200,  26,  18,   8)],
  ['splash.png',     () => makePNG(400, 800,  26,  18,   8)],
  ['byut_photo.png', () => makePNG(300, 400, 120,  30,  25)],
]

for (const [name, gen] of files) {
  const p = path.join(ASSETS, name)
  if (!fs.existsSync(p)) {
    fs.writeFileSync(p, gen())
    console.log(`✓ ${name}`)
  } else {
    console.log(`· ${name} уже есть, пропущен`)
  }
}

console.log('\n✅ Готово. Теперь можно запускать: npm install && npx expo start')
