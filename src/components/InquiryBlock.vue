<script setup lang="ts">
import { Github, Sparkles } from 'lucide-vue-next'
import type { ProfileData } from '@/data/profile'

// 邮箱暂不公开，轻咨询收口仅保留 GitHub 联系入口
defineProps<{
  profile: ProfileData
}>()
</script>

<template>
  <div class="h-full flex flex-col justify-between relative">
    <div>
      <div class="flex items-center justify-between gap-2 mb-3">
        <div class="inline-flex items-center gap-2">
          <span
            class="w-7 h-7 rounded-lg bg-amber-50 border border-amber-200/70 text-amber-700 flex items-center justify-center"
          >
            <Sparkles class="w-4 h-4" />
          </span>
          <h2 class="text-base font-bold text-zinc-900">轻咨询</h2>
        </div>
      </div>

      <p class="text-xs text-zinc-600 leading-relaxed mb-4">
        聚焦 AI 研发工作流落地 / 复杂前端架构治理，欢迎通过 GitHub 联系交流。
      </p>
    </div>

    <div class="space-y-3">
      <div
        class="px-3.5 py-3 rounded-xl bg-[#FAF8F5] border border-dashed border-zinc-300 text-xs text-zinc-600 leading-relaxed"
      >
        邮箱暂不公开，可通过 GitHub 主页了解项目动态并联系交流。
      </div>
      <a
        :href="profile.githubUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold transition-colors"
      >
        <Github class="w-4 h-4" />
        <span>前往 GitHub 联系</span>
      </a>
    </div>
  </div>
</template>
