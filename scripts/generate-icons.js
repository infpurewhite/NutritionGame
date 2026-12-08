// Generates compliant PNG placeholder icons for PWA
import fs from 'fs';
import zlib from 'zlib';

function createPNG(width, height, r = 217, g = 119, b = 6) {
  // Minimal PNG generator
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR chunk
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData.writeUInt8(8, 8); // bit depth
  ihdrData.writeUInt8(2, 9); // color type (RGB)
  ihdrData.writeUInt8(0, 10); // compression
  ihdrData.writeUInt8(0, 11); // filter
  ihdrData.writeUInt8(0, 12); // interlace

  const ihdr = createChunk('IHDR', ihdrData);

  // Raw image data with filter byte 0 at each scanline
  const rowSize = 1 + width * 3;
  const rawData = Buffer.alloc(rowSize * height);
  for (let y = 0; y < height; y++) {
    const offset = y * rowSize;
    rawData[offset] = 0; // None filter
    for (let x = 0; x < width; x++) {
      const pixelOffset = offset + 1 + x * 3;
      // create slight border/gradient effect
      const isBorder = x < 10 || x >= width - 10 || y < 10 || y >= height - 10;
      rawData[pixelOffset] = isBorder ? 28 : r;
      rawData[pixelOffset + 1] = isBorder ? 25 : g;
      rawData[pixelOffset + 2] = isBorder ? 23 : b;
    }
  }

  const compressed = zlib.deflateSync(rawData);
  const idat = createChunk('IDAT', compressed);
  const iend = createChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdr, idat, iend]);
}

function createChunk(type, data) {
  const len = data.length;
  const buf = Buffer.alloc(12 + len);
  buf.writeUInt32BE(len, 0);
  buf.write(type, 4);
  data.copy(buf, 8);
  const crc = crc32(Buffer.concat([Buffer.from(type), data]));
  buf.writeUInt32BE(crc, 8 + len);
  return buf;
}

// Standard CRC-32 table
const crcTable = [];
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  crcTable[n] = c;
}

function crc32(buf) {
  let crc = 0 ^ (-1);
  for (let i = 0; i < buf.length; i++) {
    crc = (crc >>> 8) ^ crcTable[(crc ^ buf[i]) & 0xff];
  }
  return (crc ^ (-1)) >>> 0;
}

if (!fs.existsSync('public')) fs.mkdirSync('public', { recursive: true });

fs.writeFileSync('public/pwa-192x192.png', createPNG(192, 192, 217, 119, 6));
fs.writeFileSync('public/pwa-512x512.png', createPNG(512, 512, 217, 119, 6));
fs.writeFileSync('public/pwa-maskable-512x512.png', createPNG(512, 512, 180, 83, 9));
fs.writeFileSync('public/apple-touch-icon.png', createPNG(180, 180, 217, 119, 6));
console.log('PWA icons created successfully');
