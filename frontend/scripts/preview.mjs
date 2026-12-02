import { readFile, readdir, writeFile } from 'node:fs/promises'
import { resolve, basename } from 'node:path'

const root = resolve('dist/build/h5')
let html = await readFile(resolve(root, 'index.html'), 'utf8')
const styles = [...html.matchAll(/<link[^>]*href="([^"]+\.css)"[^>]*>/g)]
for (const [tag, file] of styles) {
  const css = await readFile(resolve(root,file), 'utf8')
  html = html.replace(tag, () => '<style>'+css+'</style>')
}
const entry = html.match(/<script[^>]*src="([^"]+\.js)"[^>]*><\/script>/)
if (!entry) throw new Error('找不到网页入口')
const js = await readFile(resolve(root,entry[1]), 'utf8')
const assets = {}
for (const file of await readdir(resolve(root,'static'))) {
  const ext = file.match(/\.(png|jpg)$/i)?.[1]
  if (!ext) continue
  const data=await readFile(resolve(root,'static',file))
  assets[basename(file,'.'+ext)]='data:image/'+(ext==='jpg'?'jpeg':'png')+';base64,'+data.toString('base64')
}
html=html.replace(entry[0],'').replace('</body>',()=>'<script>window.campusPreviewImages='+JSON.stringify(assets)+'</script><script type="module">'+js.replace(/<\/script/gi,'<\\/script')+'</script></body>')
await writeFile(resolve('dist/同学有料-本地演示.html'),html)
console.log('已生成 dist/同学有料-本地演示.html')
