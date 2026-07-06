import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home/Home.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home,
    },
    {
      path: '/notes',
      name: 'Notes',
      component: () => import('@/views/Notes/Notes.vue'),
    },
  ],
});

export default router;
