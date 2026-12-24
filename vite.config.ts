import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const offline = (): Plugin => ({
  name: 'offline',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const files = ['./', ...Object.keys(bundle).filter(f => f !== 'index.html'), ...readdirSync('public')]
    const worker = readFileSync('src/sw.js', 'utf8')
    const version = createHash('sha256').update(worker + readFileSync('index.html', 'utf8') + files.join()).digest('hex').slice(0, 10)
    this.emitFile({ type: 'asset', fileName: 'sw.js', source: worker.replace('__VERSION__', version).replace('__FILES__', JSON.stringify(files)) })
  },
})

export default defineConfig({ base: './', plugins: [react(), offline()] })
