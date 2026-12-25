<script setup lang="ts">
import { CheckCircle2, Compass } from 'lucide-vue-next'
import type { ConsultingTopic } from '@/data/profile'

defineProps<{
  topics: ConsultingTopic[]
}>()
</script>

<template>
  <div class="h-full flex flex-col justify-between">
    <div class="flex items-center justify-between gap-2 mb-4">
      <div class="inline-flex items-center gap-2">
        <span
          class="w-7 h-7 rounded-lg bg-zinc-100 text-zinc-700 flex items-center justify-center"
        >
          <Compass class="w-4 h-4" />
        </span>
        <h2 class="text-base font-bold text-zinc-900">可聊方向</h2>
      </div>
      <span class="text-xs text-zinc-400">轻量专业咨询</span>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
      <div
        v-for="topic in topics"
        :key="topic.id"
        class="p-4 rounded-2xl bg-[#FAF8F5] border border-zinc-200/70 flex flex-col justify-between"
      >
        <div>
          <h3 class="text-sm font-bold text-zinc-900">{{ topic.title }}</h3>
          <p class="text-xs text-amber-700 font-medium mt-0.5 mb-3">
            {{ topic.subtitle }}
          </p>
        </div>
        <ul class="space-y-2">
          <li
            v-for="point in topic.points"
            :key="point"
            class="flex items-start gap-2 text-xs text-zinc-600 leading-relaxed"
          >
            <CheckCircle2 class="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5" />
            <span>{{ point }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
