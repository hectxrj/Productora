import { createRouter, createWebHistory } from 'vue-router'

const SITE_URL = 'https://www.theeyecode.com'
const SOCIAL_IMAGE_URL = `${SITE_URL}/og-image.jpg`
const DEFAULT_DESCRIPTION =
  'The Eye Code es una productora audiovisual de Bilbao. Creamos historias, campañas y experiencias visuales para marcas y personas.'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: {
        title: 'The Eye Code · Productora audiovisual creativa en Bilbao',
        description: DEFAULT_DESCRIPTION,
      },
    },
    {
      path: '/proyectos',
      name: 'projects',
      component: () => import('@/views/ProjectsView.vue'),
      meta: {
        title: 'Proyectos audiovisuales · The Eye Code',
        description:
          'Descubre una selección de proyectos, campañas y producciones audiovisuales creadas por The Eye Code.',
      },
    },
    {
      path: '/servicios',
      name: 'services',
      component: () => import('@/views/ServicesView.vue'),
      meta: {
        title: 'Servicios · The Eye Code',
        description:
          'Dirección creativa, producción audiovisual, desarrollo web, comunicación y experiencias de marca.',
      },
    },
    {
      path: '/metodo',
      name: 'method',
      component: () => import('@/views/MethodView.vue'),
      meta: {
        title: 'Método TEC · The Eye Code',
        description:
          'Conoce el método creativo de The Eye Code: talento, estrategia y creatividad para dar forma a cada proyecto.',
      },
    },
    {
      path: '/nosotros',
      name: 'about',
      component: () => import('@/views/AboutView.vue'),
      meta: {
        title: 'Nosotros · The Eye Code',
        description:
          'Conoce a Saioa Martín y Héctor Hernández, las dos miradas detrás de The Eye Code.',
      },
    },
    {
      path: '/contacto',
      name: 'contact',
      component: () => import('@/views/ContactView.vue'),
      meta: {
        title: 'Contacto · The Eye Code',
        description:
          'Cuéntanos tu proyecto, idea o propuesta de colaboración y hablemos de cómo hacerla realidad.',
      },
    },
    {
      path: '/aviso-legal',
      name: 'legal-notice',
      component: () => import('@/views/LegalNoticeView.vue'),
      meta: {
        title: 'Aviso legal · The Eye Code',
        description:
          'Información legal, titularidad y condiciones de uso del sitio de The Eye Code.',
      },
    },
    {
      path: '/politica-privacidad',
      name: 'privacy-policy',
      component: () => import('@/views/PrivacyPolicyView.vue'),
      meta: {
        title: 'Política de privacidad · The Eye Code',
        description: 'Información sobre el tratamiento de datos personales en The Eye Code.',
      },
    },
    {
      path: '/politica-cookies',
      name: 'cookie-policy',
      component: () => import('@/views/CookiePolicyView.vue'),
      meta: {
        title: 'Política de cookies · The Eye Code',
        description: 'Información y configuración de las cookies utilizadas por The Eye Code.',
      },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: {
        title: 'Página no encontrada · The Eye Code',
        description: 'La página solicitada no está disponible.',
      },
    },
  ],
  scrollBehavior(_to, _from, savedPosition) {
    return savedPosition ?? { top: 0 }
  },
})

router.afterEach((to) => {
  const title = (to.meta.title as string | undefined) ?? 'The Eye Code'
  const description = (to.meta.description as string | undefined) ?? DEFAULT_DESCRIPTION
  const canonicalUrl = new URL(to.path === '/' ? '/' : `${to.path}/`, SITE_URL).href

  document.title = title
  setMeta('name', 'description', description)
  setMeta('name', 'robots', to.name === 'not-found' ? 'noindex, follow' : 'index, follow')
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', description)
  setMeta('property', 'og:url', canonicalUrl)
  setMeta('property', 'og:image', SOCIAL_IMAGE_URL)
  setMeta('name', 'twitter:title', title)
  setMeta('name', 'twitter:description', description)
  setMeta('name', 'twitter:image', SOCIAL_IMAGE_URL)
  setCanonical(canonicalUrl)
})

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.content = content
}

function setCanonical(url: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!element) {
    element = document.createElement('link')
    element.rel = 'canonical'
    document.head.appendChild(element)
  }
  element.href = url
}

export default router
