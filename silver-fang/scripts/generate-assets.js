/**
 * Генерирует PNG-плейсхолдеры для ассетов приложения.
 * Запускать один раз: node scripts/generate-assets.js
 * Потом замени byut_photo.png на настоящее фото Бьют.
 */
const fs = require('fs')
const path = require('path')
const zlib = require('zlib')

function makeCRC32Table() {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c
  }
  return t
}
const CRC_TABLE = makeCRC32Table()

function crc32(buf) {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i++) c = (c >>> 8) ^ CRC_TABLE[(c ^ buf[i]) & 0xff]
  return (c ^ 0xffffffff) >>> 0
}

function pngChunk(type, data) {
  const tBuf = Buffer.from(type, 'ascii')
  const lenBuf = Buffer.allocUnsafe(4)
  lenBuf.writeUInt32BE(data.length)
  const crcVal = crc32(Buffer.concat([tBuf, data]))
  const crcBuf = Buffer.allocUnsafe(4)
  crcBuf.writeUInt32BE(crcVal)
  return Buffer.concat([lenBuf, tBuf, data, crcBuf])
}

function createPNG(w, h, r, g, b) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])

  const ihdr = Buffer.allocUnsafe(13)
  ihdr.writeUInt32BE(w, 0)
  ihdr.writeUInt32BE(h, 4)
  ihdr[8] = 8; ihdr[9] = 2; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0

  const row = Buffer.allocUnsafe(1 + w * 3)
  row[0] = 0
  for (let x = 0; x < w; x++) { row[1 + x * 3] = r; row[2 + x * 3] = g; row[3 + x * 3] = b }
  const rawRows = []
  for (let y = 0; y < h; y++) rawRows.push(row)
  const raw = Buffer.concat(rawRows)
  const compressed = zlib.deflateSync(raw)

  return Buffer.concat([
    sig,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ])
}

const assetsDir = path.join(__dirname, '..', 'assets')
if (!fs.existsSync(assetsDir)) fs.mkdirSync(assetsDir, { recursive: true })

// icon.png — тёмный фон с золотом (200x200)
if (!fs.existsSync(path.join(assetsDir, 'icon.png'))) {
  fs.writeFileSync(path.join(assetsDir, 'icon.png'), createPNG(200, 200, 26, 18, 8))
  console.log('✓ icon.png создан')
} else {
  console.log('· icon.png уже существует, пропущен')
}

// splash.png — тёмный фон (400x800)
if (!fs.existsSync(path.join(assetsDir, 'splash.png'))) {
  fs.writeFileSync(path.join(assetsDir, 'splash.png'), createPNG(400, 800, 26, 18, 8))
  console.log('✓ splash.png создан')
} else {
  console.log('· splash.png уже существует, пропущен')
}

// byut_photo.png — красный плейсхолдер (300x400)
if (!fs.existsSync(path.join(assetsDir, 'byut_photo.png'))) {
  fs.writeFileSync(path.join(assetsDir, 'byut_photo.png'), createPNG(300, 400, 120, 30, 25))
  console.log('✓ byut_photo.png создан (плейсхолдер — замени на настоящее фото!)')
} else {
  console.log('· byut_photo.png уже существует, пропущен')
}

console.log('\nГотово. Папка assets готова к сборке.')
