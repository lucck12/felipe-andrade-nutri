// Gera um único HTML (CSS e JS embutidos) a partir de dist/, para a prévia publicada.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
const out = process.argv[2] ?? 'preview.html'
const assets = readdirSync('dist/assets')
const css = readFileSync(`dist/assets/${assets.find((f) => f.endsWith('.css'))}`, 'utf8')
const js = readFileSync(`dist/assets/${assets.find((f) => f.endsWith('.js'))}`, 'utf8').replace(/<\/script/gi, '<\\/script')
  // Fotos de public/images embutidas como data URI (a prévia é um único arquivo)
  .replace(/\/(images|video)\/([\w.-]+)\.(webp|mp4)/g, (_, dir, name, ext) => {
    const mime = ext === 'mp4' ? 'video/mp4' : 'image/webp'
    return `data:${mime};base64,${readFileSync(`public/${dir}/${name}.${ext}`).toString('base64')}`
  })
const toData = (str) => str.replace(/\/(images|video)\/([\w.-]+)\.(webp|mp4)/g, (_, dir, name, ext) => {
  const mime = ext === 'mp4' ? 'video/mp4' : 'image/webp'
  return `data:${mime};base64,${readFileSync(`public/${dir}/${name}.${ext}`).toString('base64')}`
})
const html = readFileSync('dist/index.html', 'utf8')
// Abertura animada (#intro), que fica no <body> fora do React
const intro = toData(html.match(/<div id="intro"[\s\S]*?<\/svg>[\s\S]*?<\/div>\s*<\/div>/)?.[0] ?? '')
const head = html.match(/<head>([\s\S]*?)<\/head>/)[1]
const keep = head
  .split('\n')
  .filter((l) => !/<title>|preload|charset|name="viewport"|rel="icon"|assets\/index|modulepreload/.test(l))
  .join('\n')
const page = `<title>Felipe Andrade Nutricionista</title>
<meta name="claude:viewport-fit-sides" content="cover">
${keep}
<style>${css}</style>
${intro}
<div id="root"></div>
<script type="module">${js}</script>
`
writeFileSync(out, page)
console.log('wrote', out, (page.length / 1024).toFixed(0) + 'KB')
