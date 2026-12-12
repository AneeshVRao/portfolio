// Blocks commits and CI runs that contain hard-coded credentials.
// Usage: node scripts/scan-credentials.cjs [dir…]   (default: src scripts tests audits)
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dirs = process.argv.length > 2
  ? process.argv.slice(2)
  : ['src', 'scripts', 'tests', 'audits'].map(d => path.join(root, d));
const exts = new Set(['.ts', '.tsx', '.js', '.mjs', '.cjs', '.json', '.md']);
const patterns = [
  /service_[a-zA-Z0-9]+|template_[a-zA-Z0-9]+|Bearer\s+[a-zA-Z0-9_-]+/, // EmailJS ids, bearer tokens
  /AIza[0-9A-Za-z_-]{35}/,                                                 // Google API key
  /GEMINI_API_KEY\s*[=:]\s*['"]?[A-Za-z0-9_-]{20,}/,                       // GEMINI_API_KEY=<value>
];
// The legacy pattern only applies to source files; it would flag prose and test names elsewhere.
const legacyOnly = f => !/\.(ts|tsx)$/.test(f) || !f.includes(`${path.sep}src${path.sep}`);

function walkDir(dir, callback) {
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir)) {
    if (f === 'node_modules') continue;
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walkDir(p, callback);
    else callback(p);
  }
}

let hasError = false;
for (const dir of dirs) {
  walkDir(dir, (filePath) => {
    if (!exts.has(path.extname(filePath))) return;
    fs.readFileSync(filePath, 'utf8').split('\n').forEach((line, index) => {
      // The import.meta.env exemption is for the legacy pattern only: a key literal next to it is still a key.
      const hit = patterns.some((re, i) => i > 0
        ? re.test(line)
        : !legacyOnly(filePath) && re.test(line) && !line.includes('import.meta.env'));
      if (hit) {
        console.error(`❌ Potential hardcoded credentials found in ${filePath} at line ${index + 1}`);
        hasError = true;
      }
    });
  });
}

if (hasError) {
  console.error('\n🔒 Commit blocked: Hardcoded keys detected outside of environment variables.');
  process.exit(1);
} else {
  console.log('✅ Credentials scan passed.');
  process.exit(0);
}
