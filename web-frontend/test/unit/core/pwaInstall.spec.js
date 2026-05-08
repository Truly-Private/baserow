import { describe, expect, test } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const webFrontendRoot = resolve(__dirname, '../../..')

describe('PWA install integration', () => {
  test('loads the pwa-install web component on the client', () => {
    const plugin = readFileSync(
      resolve(webFrontendRoot, 'modules/core/plugins/pwaInstall.client.js'),
      'utf8'
    )

    expect(plugin).toContain("import '@khmyznikov/pwa-install'")
    expect(plugin).toContain('export default defineNuxtPlugin')
  })

  test('renders the pwa-install custom element at the app root', () => {
    const app = readFileSync(resolve(webFrontendRoot, 'app.vue'), 'utf8')

    expect(app).toContain("rel: 'manifest'")
    expect(app).toContain("href: '/manifest.json'")
    expect(app).toContain('<pwa-install')
    expect(app).toContain('manifest-url="/manifest.json"')
    expect(app).toContain('use-local-storage')
  })

  test('provides a web app manifest for install surfaces', () => {
    const manifest = JSON.parse(
      readFileSync(
        resolve(webFrontendRoot, 'modules/core/static/manifest.json'),
        'utf8'
      )
    )

    expect(manifest.name).toBe('Baserow')
    expect(manifest.display).toBe('standalone')
    expect(manifest.icons[0].src).toBe('/img/baserow-icon.svg')
  })
})
