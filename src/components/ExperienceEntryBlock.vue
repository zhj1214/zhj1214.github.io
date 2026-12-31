<script setup lang="ts">
import { ArrowRight, BookOpen } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import { experienceBookData } from '@/data/experienceBook'
</script>

<template>
  <RouterLink
    to="/experience"
    aria-label="进入工程进化手记 3D 立体翻页书"
    class="group h-full flex flex-col justify-between gap-5 focus:outline-none"
  >
    <div class="flex items-center justify-between gap-2">
      <div class="inline-flex items-center gap-2">
        <span
          class="w-7 h-7 rounded-lg bg-amber-50 border border-amber-200/70 text-amber-700 flex items-center justify-center"
        >
          <BookOpen class="w-4 h-4" />
        </span>
        <h2 class="text-base font-bold text-zinc-900">工程进化手记</h2>
      </div>
      <span
        class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-600"
      >
        3D 立体翻页书
      </span>
    </div>

    <!-- 3D 精装立体书缩略动效 -->
    <div class="flex items-center justify-center py-2">
      <div class="mini-book-stage">
        <div class="mini-book">
          <!-- 页边厚度层 -->
          <div class="mini-book-pages" aria-hidden="true"></div>
          <!-- 封面 -->
          <div class="mini-book-cover">
            <div class="mini-book-spine" aria-hidden="true"></div>
            <div class="mini-book-content">
              <span class="text-[9px] tracking-[0.2em] text-amber-300/90 uppercase font-semibold">
                SUNFLOWER
              </span>
              <div class="my-auto">
                <p class="text-[13px] font-bold text-white leading-snug">
                  <span class="block">{{ experienceBookData.cover.title.split(' · ')[0] }} ·</span>
                  <span class="block">{{ experienceBookData.cover.title.split(' · ')[1] }}</span>
                </p>
                <p class="text-[10px] text-zinc-400 mt-1">
                  {{ experienceBookData.cover.period }}
                </p>
              </div>
              <div class="flex items-center justify-between text-[9px] text-zinc-400 pt-2 border-t border-white/10">
                <span>{{ experienceBookData.chapters.length }} 个章节</span>
                <span class="text-amber-300">精装版</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="flex items-center justify-between gap-3 pt-3 border-t border-zinc-100">
      <p class="text-xs text-zinc-500 leading-relaxed">
        从客户端起步到 AI 原生研发工程化，支持年份直达与时间轴总览。
      </p>
      <span
        class="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 group-hover:bg-zinc-900 group-hover:text-white text-xs font-semibold transition-colors"
      >
        <span>翻阅</span>
        <ArrowRight class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </div>
  </RouterLink>
</template>

<style scoped>
.mini-book-stage {
  perspective: 900px;
}

.mini-book {
  position: relative;
  width: 148px;
  height: 184px;
  transform-style: preserve-3d;
  transform: rotateY(-20deg) rotateX(6deg);
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.group:hover .mini-book {
  transform: rotateY(-8deg) rotateX(2deg) translateY(-3px);
}

.mini-book-pages {
  position: absolute;
  inset: 4px -7px 4px 8px;
  border-radius: 3px 10px 10px 3px;
  background: repeating-linear-gradient(
    90deg,
    #faf8f5 0px,
    #faf8f5 2px,
    #e4e4e7 2px,
    #e4e4e7 3px
  );
  border: 1px solid #d4d4d8;
  transform: translateZ(-6px);
  box-shadow: 10px 14px 24px rgba(24, 24, 27, 0.14);
}

.mini-book-cover {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 4px 12px 12px 4px;
  background: linear-gradient(145deg, #27272a 0%, #18181b 65%, #111113 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  overflow: hidden;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
}

.mini-book-spine {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 14px;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.14) 0%,
    rgba(0, 0, 0, 0.35) 55%,
    rgba(255, 255, 255, 0.06) 100%
  );
}

.mini-book-content {
  height: 100%;
  padding: 16px 14px 14px 22px;
  display: flex;
  flex-direction: column;
}
</style>
