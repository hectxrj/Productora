import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: { title: 'The Eye Code · Productora audiovisual' },
    },
    {
      path: '/proyectos',
      name: 'projects',
      component: () => import('@/views/ProjectsView.vue'),
      meta: { title: 'Proyectos · The Eye Code' },
    },
    {
      path: '/servicios',
      name: 'services',
      component: () => import('@/views/ServicesView.vue'),
      meta: { title: 'Servicios · The Eye Code' },
    },
    {
      path: '/metodo',
      name: 'method',
      component: () => import('@/views/MethodView.vue'),
      meta: { title: 'Método · The Eye Code' },
    },
    {
      path: '/nosotros',
      name: 'about',
      component: () => import('@/views/AboutView.vue'),
      meta: { title: 'Nosotros · The Eye Code' },
    },
    {
      path: '/contacto',
      name: 'contact',
      component: () => import('@/views/ContactView.vue'),
      meta: { title: 'Contacto · The Eye Code' },
    },
    {
      path: '/aviso-legal',
      name: 'legal-notice',
      component: () => import('@/views/LegalNoticeView.vue'),
      meta: { title: 'Aviso legal · The Eye Code' },
    },
    {
      path: '/politica-privacidad',
      name: 'privacy-policy',
      component: () => import('@/views/PrivacyPolicyView.vue'),
      meta: { title: 'Política de privacidad · The Eye Code' },
    },
    {
      path: '/politica-cookies',
      name: 'cookie-policy',
      component: () => import('@/views/CookiePolicyView.vue'),
      meta: { title: 'Política de cookies · The Eye Code' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
  scrollBehavior(_to, _from, savedPosition) {
    return savedPosition ?? { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = (to.meta.title as string | undefined) ?? 'The Eye Code'
})

export default router
