import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import App from './App.jsx'
import { siteConfig } from './config/site.js'

describe('application shell', () => {
  it('renders the temporary brand inside the main landmark', () => {
    const html = renderToStaticMarkup(createElement(App))

    expect(html).toContain('<main')
    expect(html).toContain(`<h1>${siteConfig.brandName}</h1>`)
    expect(html).toContain('</main>')
  })
})
