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
        title: 'Sunflower | AI 原生全栈工程师 · Go / Vue / 多 Agent 工程化',
      },
    },
    {
      path: '/experience',
      name: 'experience',
      component: ExperiencePage,
      meta: {
        title: '个人经历画册 | Sunflower',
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
