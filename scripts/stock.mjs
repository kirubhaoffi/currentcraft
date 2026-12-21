// Optimises the licensed stock photos in _src/stock (Pexels – free for commercial use, no attribution required).
// Sources: pexels.com/photo/<ID>   hero/about: 27928760, 27928761 · panel: 5767595 · switchboard: 5691589
//          lighting: 20015961 · maintenance: 34054464 · residential wiring: 4981802
import sharp from 'sharp';
const map = {
  'panel': ['5767595', 1200],
  'switchboard': ['5691589', 1200], 'lighting': ['20015961', 1200], 'maintenance': ['34054464', 1200], 'wiring': ['4981802', 1200],
};
for (const [name, [id, w]] of Object.entries(map)) {
  const m = await sharp(`_src/stock/${id}.jpg`).metadata();
  await sharp(`_src/stock/${id}.jpg`).resize({ width: Math.min(w, m.width) }).jpeg({ quality: 80, mozjpeg: true }).toFile(`public/images/${name}.jpg`);
  console.log(name, m.width, m.height);
}
