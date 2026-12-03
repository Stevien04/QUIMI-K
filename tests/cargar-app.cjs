// Une app.js y los módulos de js/ en el mismo orden en que los carga index.html.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');

function leerApp() {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const archivos = [...html.matchAll(/<script src="(app\.js|js\/[^"?]+)(?:\?[^"]*)?"/g)].map(m => m[1]);
  return archivos.map(archivo => fs.readFileSync(path.join(root, archivo), 'utf8')).join('\n');
}

module.exports = { leerApp };
