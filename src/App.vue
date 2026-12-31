<script setup lang="ts">
import { BookOpen, User } from 'lucide-vue-next'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import SunflowerEmblem from '@/components/SunflowerEmblem.vue'

const route = useRoute()
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- 简洁顶部导航 -->
    <header class="sticky top-0 z-30 bg-[#F6F5F2]/85 backdrop-blur-md border-b border-zinc-200/70">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <RouterLink
          to="/"
          class="inline-flex items-center gap-2.5 group focus:outline-none"
          aria-label="返回 Sunflower 首页名片"
        >
          <SunflowerEmblem :size="34" class="rounded-xl shadow-sm transition-transform group-hover:scale-105" />
          <span class="font-bold tracking-tight text-lg text-zinc-900">Sunflower</span>
        </RouterLink>

        <nav aria-label="主导航" class="flex items-center gap-1 p-1 rounded-2xl bg-white border border-zinc-200/80 shadow-sm">
          <RouterLink
            to="/"
            :class="[
              'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors',
              route.path === '/'
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100',
            ]"
          >
            <User class="w-3.5 h-3.5" />
            <span>名片</span>
          </RouterLink>
          <RouterLink
            to="/experience"
            :class="[
              'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors',
              route.path === '/experience'
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100',
            ]"
          >
            <BookOpen class="w-3.5 h-3.5" />
            <span>工程进化手记</span>
          </RouterLink>
        </nav>
      </div>
    </header>

    <!-- 主内容区 -->
    <main class="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 md:py-12">
      <RouterView />
    </main>

    <!-- 页脚 -->
    <footer class="max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 border-t border-zinc-200/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-400">
      <p>© 2026 Sunflower · 资深前端架构师 / AI 原生研发工程化实践者</p>
      <p>纯静态构建 · Vue 3 + Vite + Tailwind CSS</p>
    </footer>
  </div>
</template>
