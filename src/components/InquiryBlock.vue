<script setup lang="ts">
import { Check, Copy, Github, Mail, Sparkles } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import type { ProfileData } from '@/data/profile'

const props = defineProps<{
  profile: ProfileData
}>()

const hasEmail = computed(() => Boolean(props.profile.email?.trim()))
const copied = ref(false)
const toastMessage = ref('')
let toastTimer: ReturnType<typeof setTimeout> | null = null

const showToast = (msg: string) => {
  toastMessage.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 2400)
}

const copyEmail = async () => {
  if (!hasEmail.value) return
  try {
    await navigator.clipboard.writeText(props.profile.email)
    copied.value = true
    showToast('已复制公开邮箱，欢迎随时来信交流')
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    showToast('请手动选中邮箱地址进行复制')
  }
}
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
          <h2 class="text-base font-bold text-zinc-900">轻量交流入口</h2>
        </div>
      </div>

      <p class="text-xs text-zinc-600 leading-relaxed mb-4">
        欢迎围绕 AI 研发工作流落地、多 Agent 工程治理或 Go / Vue 技术架构直接来信，通常 24 小时内回复。
      </p>
    </div>

    <!-- 已配置公开邮箱 -->
    <div v-if="hasEmail" class="space-y-3">
      <div
        class="px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-zinc-200/80 flex items-center justify-between gap-2"
      >
        <span class="text-sm font-mono font-medium text-zinc-800 truncate">
          {{ profile.email }}
        </span>
        <button
          type="button"
          aria-label="复制公开邮箱"
          class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-zinc-200 hover:border-zinc-300 text-xs font-medium text-zinc-700 transition-colors"
          @click="copyEmail"
        >
          <Check v-if="copied" class="w-3.5 h-3.5 text-emerald-600" />
          <Copy v-else class="w-3.5 h-3.5" />
          <span>{{ copied ? '已复制' : '复制' }}</span>
        </button>
      </div>

      <div class="flex flex-wrap gap-2.5">
        <a
          :href="'mailto:' + profile.email"
          class="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold transition-colors"
        >
          <Mail class="w-4 h-4" />
          <span>邮件直联</span>
        </a>
        <a
          :href="profile.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200/80 text-zinc-800 text-sm font-semibold transition-colors"
        >
          <Github class="w-4 h-4" />
          <span>GitHub</span>
        </a>
      </div>
    </div>

    <!-- 未配置公开邮箱时优雅降级，不渲染坏 mailto: 链接 -->
    <div v-else class="space-y-3">
      <div
        class="px-3.5 py-3 rounded-xl bg-[#FAF8F5] border border-dashed border-zinc-300 text-xs text-zinc-600 leading-relaxed"
      >
        公开邮箱待配置，欢迎先通过 GitHub 主页了解项目动态并联系交流。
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

    <!-- 优雅轻提示 Toast -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-1"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-1"
    >
      <div
        v-if="toastMessage"
        role="status"
        aria-live="polite"
        class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-medium shadow-lg"
      >
        {{ toastMessage }}
      </div>
    </Transition>
  </div>
</template>
