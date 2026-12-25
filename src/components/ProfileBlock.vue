<script setup lang="ts">
import { ArrowDownRight, Github, Mail, MapPin } from 'lucide-vue-next'
import SunflowerEmblem from './SunflowerEmblem.vue'
import type { ProfileData } from '@/data/profile'

defineProps<{
  profile: ProfileData
}>()

defineEmits<{
  'scroll-to-inquiry': []
}>()
</script>

<template>
  <div class="h-full flex flex-col justify-between gap-6">
    <div>
      <div class="flex items-start justify-between gap-4 mb-5">
        <div class="flex items-center gap-4">
          <SunflowerEmblem :size="60" class="rounded-2xl shadow-sm" />
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <h1 class="text-2xl font-bold tracking-tight text-zinc-900">
                {{ profile.name }}
              </h1>
              <span
                class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/70"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                {{ profile.availability }}
              </span>
            </div>
            <p class="text-sm text-amber-700 font-semibold mt-1">
              {{ profile.tagline }}
            </p>
          </div>
        </div>
      </div>

      <p class="text-zinc-600 text-[15px] leading-relaxed mb-5">
        {{ profile.bio }}
      </p>

      <div class="flex flex-wrap gap-2" aria-label="核心技术栈">
        <span
          v-for="skill in profile.skills"
          :key="skill"
          class="px-3 py-1 bg-zinc-100 text-zinc-800 text-xs font-medium rounded-full border border-zinc-200/70"
        >
          {{ skill }}
        </span>
      </div>
    </div>

    <div
      class="pt-4 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-3"
    >
      <div class="flex items-center gap-2">
        <a
          :href="profile.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="访问 Sunflower 的 GitHub 主页"
          class="inline-flex items-center gap-1.5 px-3 py-2 bg-zinc-100 hover:bg-zinc-200/80 text-zinc-800 text-xs font-medium rounded-xl transition-colors"
        >
          <Github class="w-4 h-4" />
          <span>GitHub</span>
        </a>
        <a
          v-if="profile.email"
          :href="'mailto:' + profile.email"
          aria-label="通过邮件联系 Sunflower"
          class="inline-flex items-center gap-1.5 px-3 py-2 bg-zinc-100 hover:bg-zinc-200/80 text-zinc-800 text-xs font-medium rounded-xl transition-colors"
        >
          <Mail class="w-4 h-4" />
          <span>邮件联系</span>
        </a>
        <span
          class="hidden sm:inline-flex items-center gap-1 text-xs text-zinc-400 ml-1"
        >
          <MapPin class="w-3.5 h-3.5" />
          {{ profile.location }}
        </span>
      </div>

      <button
        type="button"
        class="inline-flex items-center gap-1.5 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold rounded-xl transition-colors"
        @click="$emit('scroll-to-inquiry')"
      >
        <span>发起交流</span>
        <ArrowDownRight class="w-4 h-4" />
      </button>
    </div>
  </div>
</template>
