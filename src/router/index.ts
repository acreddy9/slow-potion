import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: 'Slow Potion'
      },
    },
    {
      path: '/setlist',
      name: 'setlist',
      // route level code-splitting
      // this generates a separate chunk (Setlist.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/SetlistView.vue'),
      meta: {
        title: 'Setlist | Slow Potion'
      },
    },
    {
      path: '/gallery',
      name: 'gallery',
      // route level code-splitting
      // this generates a separate chunk (Gallery.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/GalleryView.vue'),
      meta: {
        title: 'Gallery | Slow Potion'
      },
    },
    {
      path: '/contact',
      name: 'contact',
      // route level code-splitting
      // this generates a separate chunk (Contact.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/ContactView.vue'),
      meta: {
        title: 'Contact | Slow Potion'
      },
    },
    {
      // Catch-all for paths that match no route above. Pairs with the
      // dist/404.html copy (see the build-only script): GitHub Pages serves
      // that copy for unknown paths, so deep links reach the app and land
      // here instead of rendering a blank page.
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: {
        title: 'Page Not Found | Slow Potion'
      },
    },
  ],
})

router.beforeEach((to, from) => {
  document.title = `${to.meta.title}`
  return
})

export default router
