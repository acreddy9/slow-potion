import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    // {
    //   path: '/setlist',
    //   name: 'setlist',
    //   // route level code-splitting
    //   // this generates a separate chunk (Setlist.[hash].js) for this route
    //   // which is lazy-loaded when the route is visited.
    //   component: () => import('../views/SetlistView.vue'),
    // },
    {
      path: '/setlist',
      name: 'setlist',
      // route level code-splitting
      // this generates a separate chunk (Gallery.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/SetlistView.vue'),
    },
    {
      path: '/gallery',
      name: 'gallery',
      // route level code-splitting
      // this generates a separate chunk (Gallery.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/GalleryView.vue'),
    },
    {
      path: '/contact',
      name: 'contact',
      // route level code-splitting
      // this generates a separate chunk (Contact.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/ContactView.vue'),
    },
  ],
})

export default router
