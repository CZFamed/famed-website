import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';

const [dir, ...ids] = process.argv.slice(2);
fs.mkdirSync(dir, { recursive: true });

function get(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'user-agent': 'Mozilla/5.0' } }, (res) => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location && redirects < 5) {
        res.resume();
        return resolve(get(res.headers.location, redirects + 1));
      }
      if (res.statusCode !== 200) { res.resume(); return reject(new Error('HTTP ' + res.statusCode)); }
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
    }).on('error', reject);
  });
}

for (const id of ids) {
  const out = path.join(dir, `${id}.jpg`);
  if (fs.existsSync(out)) { console.log('skip', id); continue; }
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400`;
  try {
    const buf = await get(url);
    fs.writeFileSync(out, buf);
    console.log(id, Math.round(buf.length / 1024) + 'KB');
  } catch (e) {
    console.log('FAIL', id, e.message);
  }
}
