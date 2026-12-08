import { describe, expect, it } from 'vitest'
import { navigationItems, contactItem } from './navigation.js'
import de from '../i18n/locales/de.json'
import en from '../i18n/locales/en.json'

describe('navigation configuration', () => {
  it('uses unique, static section fragments with translated labels', () => {
    expect(navigationItems.map(({ id }) => id)).toEqual([
      'products', 'applications', 'projects', 'about', 'contact',
    ])
    expect(new Set(navigationItems.map(({ id }) => id)).size).toBe(navigationItems.length)
    for (const { id, labelKey, href } of navigationItems) {
      expect(href).toBe(`#${id}`)
      expect(labelKey).toBe(`navigation.${id}`)
      expect(de.navigation[id]).toBeTruthy()
      expect(en.navigation[id]).toBeTruthy()
      if (id === 'products' || id === 'applications') {
        expect(de[id].heading).toBeTruthy()
        expect(en[id].heading).toBeTruthy()
      } else {
        expect(de.home.sections[id]).toBeTruthy()
        expect(en.home.sections[id]).toBeTruthy()
      }
    }
    expect(contactItem.id).toBe('contact')
  })
})
