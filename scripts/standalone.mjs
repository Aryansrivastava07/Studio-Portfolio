// Bundle the single Vite entry and its local media for direct file:// viewing.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

function read(path) {
  return readFileSync('dist' + path, 'utf8')
}

function inline(path, type) {
  return 'data:' + type + ';base64,' + readFileSync('dist' + path).toString('base64')
}

const html = read('/index.html')
const icon = inline('/mark.svg', 'image/svg+xml')
const preview = html
  .replace(/<link rel="preload"[^>]*>/g, '')
  .replace('/mark.svg', icon)
  .replace(/<meta property="og:image"[^>]*>/g, '')
  .replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/, (_, path) => {
    const css = read(path)
      .replaceAll('/mark.svg', icon)
      .replace(/\/assets\/[\w-]+\.(woff2?)/g, (file, type) => inline(file, 'font/' + type))
    return '<style>' + css + '</style>'
  })
  .replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/, (_, path) => {
    const media = ['/prime.webp', '/equipment.png', ...['work', 'films'].flatMap(folder =>
      readdirSync('dist/' + folder).map(file => '/' + folder + '/' + file))]
    let source = read(path)
    for (const [i, file] of media.entries()) {
      const name = '__media' + i
      const type = file.endsWith('.png') ? 'image/png' : file.endsWith('.mp4') ? 'video/mp4' : file.endsWith('.webp') ? 'image/webp' : 'image/jpeg'
      source = 'const ' + name + ' = "' + inline(file, type) + '";\n' +
        source.replaceAll(JSON.stringify(file), name)
    }
    return '<script type="module">' + source.replaceAll('</script', '<\\/script') + '</script>'
  })

writeFileSync('Aryan-Studio.html', preview)
writeFileSync('Frameshift.html', preview)