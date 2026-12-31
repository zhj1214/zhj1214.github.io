import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '@/pages/index.vue'
import ExperiencePage from '@/pages/experience.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
      meta: {
        title: 'Sunflower · 资深前端架构师 / AI 原生研发工程化实践者',
      },
    },
    {
      path: '/experience',
      name: 'experience',
      component: ExperiencePage,
      meta: {
        title: '工程进化手记 | Sunflower',
      },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  if (typeof to.meta?.title === 'string') {
    document.title = to.meta.title
  }
})

export default router
