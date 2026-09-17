import { beforeEach, afterEach, describe, it, expect, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import App from '@/App.vue'
import router from '@/router'

describe('Application navigation', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.stubGlobal('scrollTo', vi.fn())
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({
        matches: false,
        addEventListener: vi.fn<() => void>(),
        removeEventListener: vi.fn<() => void>(),
      })),
    )
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('renders the home page inside the shared layout', async () => {
    await router.push('/')
    await router.isReady()
    const wrapper = mount(App, { global: { plugins: [router] } })
    expect(wrapper.get('#hero-title').text()).toContain('Historias que dejan huella')
    expect(wrapper.find('.featured-work').exists()).toBe(true)
    expect(wrapper.get('.skip-link').attributes('href')).toBe('#main-content')
    expect(wrapper.find('header').exists()).toBe(true)
    expect(wrapper.find('footer').exists()).toBe(true)
    wrapper.unmount()
  })

  it('closes the mobile menu with Escape', async () => {
    await router.push('/')
    const wrapper = mount(App, { global: { plugins: [router] } })
    await wrapper.get('.burger').trigger('click')
    expect(wrapper.get('.burger').attributes('aria-expanded')).toBe('true')
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await flushPromises()
    expect(wrapper.get('.burger').attributes('aria-expanded')).toBe('false')
    expect(document.body.style.overflow).not.toBe('hidden')
    wrapper.unmount()
  })

  it('renders a dedicated services page', async () => {
    await router.push('/servicios')
    const wrapper = mount(App, { global: { plugins: [router] } })
    await flushPromises()
    expect(router.currentRoute.value.name).toBe('services')
    expect(wrapper.get('#services-title').text()).toContain('Lo imaginamos')
    expect(document.title).toBe('Servicios · The Eye Code')
    expect(wrapper.get('.desktop-links a[href="/servicios"]').classes()).toContain(
      'router-link-active',
    )
    wrapper.unmount()
  })

  it('offers a working return home from an unknown route', async () => {
    await router.push('/pagina-inexistente')
    const wrapper = mount(App, { global: { plugins: [router] } })
    expect(wrapper.get('main h1').text()).toBe('Página no encontrada')
    await wrapper.get('main a').trigger('click')
    await flushPromises()
    expect(router.currentRoute.value.name).toBe('home')
    expect(wrapper.get('#hero-title').text()).toContain('Historias que dejan huella')
    wrapper.unmount()
  })
})
