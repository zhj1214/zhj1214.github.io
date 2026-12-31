<script setup lang="ts">
import { ArrowUpRight, Award } from 'lucide-vue-next'
import type { ProjectItem } from '@/data/profile'

defineProps<{
  projects: ProjectItem[]
}>()
</script>

<template>
  <div class="h-full flex flex-col">
    <div class="flex flex-wrap items-center justify-between gap-2 mb-5">
      <div>
        <h2 class="text-lg font-bold text-zinc-900">代表实践</h2>
        <p class="text-xs text-zinc-500 mt-0.5">
          AI 原生研发工作流、大型前端架构演进与多端工程基座
        </p>
      </div>
      <span
        class="text-xs text-zinc-500 font-medium px-2.5 py-1 rounded-full bg-zinc-100"
      >
        {{ projects.length }} 张王牌实践
      </span>
    </div>

    <!-- 桌面端 3 列横向排布，平板 2 列时末卡横跨，移动端单列堆叠，避免孤卡留白 -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <article
        v-for="(project, index) in projects"
        :key="project.id"
        :class="[
          'flex flex-col justify-between p-5 bg-[#FAF8F5] rounded-2xl border border-zinc-200/70 hover:border-zinc-300 transition-colors',
          projects.length % 2 === 1 && index === projects.length - 1
            ? 'md:col-span-2 lg:col-span-1'
            : '',
        ]"
      >
        <div>
          <div class="flex items-start justify-between gap-3 mb-2">
            <div>
              <h3 class="font-bold text-[15px] text-zinc-900 leading-snug">
                {{ project.title }}
              </h3>
              <p class="text-xs text-zinc-500 font-medium mt-1">
                角色：{{ project.role }}
              </p>
            </div>
            <a
              v-if="project.link"
              :href="project.link"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="'查看项目 ' + project.title"
              class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-zinc-200 text-xs font-medium text-zinc-700 hover:text-zinc-900 hover:border-zinc-300 transition-colors"
            >
              <span>查看</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </a>
          </div>

          <div
            class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200/70 text-amber-800 text-xs font-semibold mb-3"
          >
            <Award class="w-3.5 h-3.5 shrink-0" />
            <span>{{ project.achievement }}</span>
          </div>

          <p class="text-xs text-zinc-600 leading-relaxed mb-4">
            {{ project.description }}
          </p>
        </div>

        <div class="flex flex-wrap gap-1.5">
          <span
            v-for="tech in project.techStack"
            :key="tech"
            class="px-2.5 py-0.5 bg-white border border-zinc-200/80 text-[11px] font-medium text-zinc-600 rounded-md"
          >
            {{ tech }}
          </span>
        </div>
      </article>
    </div>
  </div>
</template>
