import site from './site.txt'
import renderer from './renderer.txt'
import building from './building.txt'
import surfaces from './surfaces.txt'
import booth from './booth.txt'
import views from './views.txt'
import {assemble} from './assemble.js'
import home from './index.html'
import room from './room.js'
import icons from './icons.js'
import manifest from './manifest.webmanifest'
import sw from './sw.txt'

const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0))
export default {
  async fetch(request) {
    const path = new URL(request.url).pathname
    let type = 'text/html; charset=utf-8'
    let body
    if (path === '/') body = home
    else if (path === '/room') body = assemble(await new Response(new Blob([bytes(room)]).stream().pipeThrough(new DecompressionStream('gzip'))).text(), surfaces + "\n" + booth + "\n" + site, views, building, renderer)
    else if (path === '/sw.js') { body = sw; type = 'application/javascript' }
    else if (path === '/manifest.webmanifest') { body = manifest; type = 'application/manifest+json' }
    else if (Object.hasOwn(icons, path)) { body = bytes(icons[path]); type = 'image/png' }
    else return new Response('Missing', {status: 404})
    return new Response(request.method === 'HEAD' ? null : body, {headers: {
      'Content-Type': type, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff'
    }})
  }
}
