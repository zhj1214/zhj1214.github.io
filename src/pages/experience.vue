<script setup lang="ts">
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Github,
  Keyboard,
  List,
  Mail,
} from 'lucide-vue-next'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import SunflowerEmblem from '@/components/SunflowerEmblem.vue'
import { experienceBookData } from '@/data/experienceBook'
import { profileData } from '@/data/profile'

type ViewMode = 'book' | 'timeline'

const viewMode = ref<ViewMode>('book')
const chapters = experienceBookData.chapters
const totalSheets = chapters.length + 1 // 实体书页数 = 跨页数 + 1（封面所在页翻过后成为左页）
const maxStep = totalSheets // step：0 封面，1..chapters.length 各跨页，maxStep 封底

const currentStep = ref(0)
const flipDirection = ref<'next' | 'prev'>('next')
const flippingSet = ref<Set<number>>(new Set())
let flipTimer: ReturnType<typeof setTimeout> | null = null

const bookmarks = computed(() => [
  { step: 0, label: '封面', shortLabel: '封面' },
  ...chapters.map((ch, idx) => ({
    step: idx + 1,
    label: ch.period,
    shortLabel: ch.period.split(' ')[0],
  })),
  { step: maxStep, label: '封底', shortLabel: '封底' },
])

const goToStep = (target: number) => {
  const clamped = Math.max(0, Math.min(maxStep, target))
  if (clamped === currentStep.value) return

  const prev = currentStep.value
  flipDirection.value = clamped > prev ? 'next' : 'prev'

  const start = Math.min(prev, clamped)
  const end = Math.max(prev, clamped)
  const nextSet = new Set<number>()
  for (let i = start; i < end; i++) {
    nextSet.add(i)
  }
  flippingSet.value = nextSet
  currentStep.value = clamped

  if (flipTimer) clearTimeout(flipTimer)
  flipTimer = setTimeout(() => {
    flippingSet.value = new Set()
  }, 680)
}

const nextStep = () => goToStep(currentStep.value + 1)
const prevStep = () => goToStep(currentStep.value - 1)

const getSheetZIndex = (sheetIndex: number): number => {
  if (flippingSet.value.has(sheetIndex)) {
    return flipDirection.value === 'next'
      ? 30 + (totalSheets - sheetIndex)
      : 30 + sheetIndex
  }
  if (sheetIndex < currentStep.value) {
    return sheetIndex + 1
  }
  return totalSheets - sheetIndex
}

const bookShiftClass = computed(() => {
  if (currentStep.value === 0) return 'book-closed-front'
  if (currentStep.value === maxStep) return 'book-closed-back'
  return 'book-open'
})

const currentChapter = computed(() => {
  if (currentStep.value >= 1 && currentStep.value <= chapters.length) {
    return chapters[currentStep.value - 1]
  }
  return null
})

const handleKeydown = (e: KeyboardEvent) => {
  if (viewMode.value !== 'book') return
  const tag = (e.target as HTMLElement | null)?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    nextStep()
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    prevStep()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  if (flipTimer) clearTimeout(flipTimer)
})
</script>

<template>
  <div class="space-y-6">
    <!-- 顶部控制栏：标题 + 一键切换（3D 立体书 / 平铺时间轴总览） -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div class="inline-flex items-center gap-2 text-xs font-semibold text-amber-700 uppercase tracking-wider mb-1">
          <BookOpen class="w-3.5 h-3.5" />
          <span>Sunflower Monograph</span>
        </div>
        <h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
          {{ experienceBookData.cover.title }}
        </h1>
      </div>

      <div
        role="group"
        aria-label="视图模式切换"
        class="inline-flex self-start sm:self-auto items-center p-1 rounded-2xl bg-white border border-zinc-200/90 shadow-sm"
      >
        <button
          type="button"
          :aria-pressed="viewMode === 'book'"
          :class="[
            'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors',
            viewMode === 'book'
              ? 'bg-zinc-900 text-white'
              : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100',
          ]"
          @click="viewMode = 'book'"
        >
          <BookOpen class="w-3.5 h-3.5" />
          <span>3D 立体书</span>
        </button>
        <button
          type="button"
          :aria-pressed="viewMode === 'timeline'"
          :class="[
            'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors',
            viewMode === 'timeline'
              ? 'bg-zinc-900 text-white'
              : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100',
          ]"
          @click="viewMode = 'timeline'"
        >
          <List class="w-3.5 h-3.5" />
          <span>平铺时间轴总览</span>
        </button>
      </div>
    </div>

    <!-- ==================== 模式一：3D 立体书 ==================== -->
    <div v-if="viewMode === 'book'" class="space-y-6">
      <!-- 年份章节书签索引（桌面端 & 移动端通用胶囊目录） -->
      <nav
        aria-label="年份章节书签索引"
        class="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
      >
        <button
          v-for="bm in bookmarks"
          :key="bm.step"
          type="button"
          :aria-current="currentStep === bm.step ? 'page' : undefined"
          :class="[
            'shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all',
            currentStep === bm.step
              ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
              : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400 hover:text-zinc-900',
          ]"
          @click="goToStep(bm.step)"
        >
          {{ bm.label }}
        </button>
      </nav>

      <!-- 桌面端 (>= 768px)：双页 3D 精装立体翻页书 -->
      <div class="hidden md:flex flex-col items-center">
        <div class="book-stage w-full flex justify-center py-4">
          <div :class="['book-shell', bookShiftClass]">
            <!-- 左/右纸张厚度层叠底衬 -->
            <div
              v-if="currentStep > 0"
              class="book-edge-left"
              aria-hidden="true"
            ></div>
            <div
              v-if="currentStep < maxStep"
              class="book-edge-right"
              aria-hidden="true"
            ></div>

            <!-- 可翻转书页，数量由章节数据驱动 -->
            <div
              v-for="sheetIndex in totalSheets"
              :key="sheetIndex - 1"
              :class="[
                'book-sheet',
                { 'is-flipped': sheetIndex - 1 < currentStep },
              ]"
              :style="{ zIndex: getSheetZIndex(sheetIndex - 1) }"
            >
              <!-- ===== 书页正面（右页：sheetIndex-1 === 0 为封面，其余为对应章节右页） ===== -->
              <div
                :class="[
                  'sheet-face sheet-front',
                  sheetIndex - 1 === 0 ? 'face-hardcover' : 'face-paper-right',
                  { 'cursor-pointer': sheetIndex - 1 === currentStep },
                ]"
                @click="sheetIndex - 1 === currentStep && nextStep()"
              >
                <!-- 封面 -->
                <template v-if="sheetIndex - 1 === 0">
                  <div class="hardcover-spine" aria-hidden="true"></div>
                  <div class="h-full pl-9 pr-8 py-10 flex flex-col justify-between">
                    <div class="flex items-center justify-between">
                      <span class="text-[11px] font-semibold tracking-[0.22em] text-amber-400 uppercase">
                        {{ experienceBookData.cover.eyebrow }}
                      </span>
                      <SunflowerEmblem :size="36" class="rounded-xl ring-1 ring-white/15" />
                    </div>

                    <div class="space-y-4">
                      <div class="w-10 h-0.5 bg-amber-400/80"></div>
                      <h2 class="text-[26px] font-bold text-white tracking-tight leading-snug">
                        <span class="block">{{ experienceBookData.cover.title.split(' · ')[0] }} ·</span>
                        <span class="block">{{ experienceBookData.cover.title.split(' · ')[1] }}</span>
                      </h2>
                      <p class="text-sm text-zinc-300 leading-relaxed">
                        {{ experienceBookData.cover.subtitle }}
                      </p>
                      <p class="text-xs font-mono text-amber-300/90 pt-2">
                        {{ experienceBookData.cover.period }}
                      </p>
                    </div>

                    <div class="pt-5 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
                      <span>{{ experienceBookData.cover.edition }}</span>
                      <span class="inline-flex items-center gap-1 text-amber-300 font-semibold">
                        <span>点击翻开</span>
                        <ArrowRight class="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </template>

                <!-- 章节右页：量化硬核产出 -->
                <template v-else>
                  <div class="spine-shadow-right" aria-hidden="true"></div>
                  <div class="h-full px-9 py-9 flex flex-col justify-between overflow-hidden">
                    <div class="flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                      <span>KEY OUTPUTS</span>
                      <span>CHAPTER {{ chapters[sheetIndex - 2].indexLabel }}</span>
                    </div>

                    <div class="space-y-4 my-auto">
                      <div
                        v-for="(out, oIdx) in chapters[sheetIndex - 2].outputs"
                        :key="oIdx"
                        class="p-4 rounded-2xl bg-white border border-zinc-200/80 shadow-[0_1px_2px_rgba(24,24,27,0.03)]"
                      >
                        <div class="inline-flex items-center px-2.5 py-0.5 rounded-md bg-amber-50 border border-amber-200/70 text-amber-800 text-xs font-bold mb-2">
                          {{ out.metric }}
                        </div>
                        <p class="text-sm text-zinc-700 leading-relaxed">
                          {{ out.detail }}
                        </p>
                      </div>
                    </div>

                    <div class="flex items-center justify-between text-[11px] text-zinc-400 pt-3 border-t border-zinc-200/70">
                      <span>点击右页继续翻阅</span>
                      <span class="font-mono">P.{{ (sheetIndex - 1) * 2 }}</span>
                    </div>
                  </div>
                </template>
              </div>

              <!-- ===== 书页背面（左页：非末页为章节左页，末页为封底） ===== -->
              <div
                :class="[
                  'sheet-face sheet-back',
                  sheetIndex - 1 === totalSheets - 1 ? 'face-hardcover-back' : 'face-paper-left',
                  { 'cursor-pointer': sheetIndex - 1 === currentStep - 1 && sheetIndex - 1 < totalSheets - 1 },
                ]"
                @click="
                  sheetIndex - 1 === currentStep - 1 &&
                    sheetIndex - 1 < totalSheets - 1 &&
                    prevStep()
                "
              >
                <!-- 封底 -->
                <template v-if="sheetIndex - 1 === totalSheets - 1">
                  <div class="hardcover-spine-right" aria-hidden="true"></div>
                  <div class="h-full pl-8 pr-9 py-10 flex flex-col justify-between">
                    <div class="flex items-center justify-between">
                      <span class="text-[11px] font-semibold tracking-[0.22em] text-amber-400 uppercase">
                        {{ experienceBookData.backCover.eyebrow }}
                      </span>
                      <SunflowerEmblem :size="32" class="rounded-xl ring-1 ring-white/15" />
                    </div>

                    <div class="space-y-4">
                      <p class="text-xl font-bold text-white leading-snug">
                        {{ experienceBookData.backCover.closing }}
                      </p>
                      <p class="text-sm text-zinc-300 leading-relaxed">
                        {{ experienceBookData.backCover.subClosing }}
                      </p>
                    </div>

                    <div class="space-y-3 pt-5 border-t border-white/10">
                      <div class="flex items-center gap-2.5">
                        <RouterLink
                          to="/#inquiry"
                          class="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 text-xs font-bold transition-colors"
                          @click.stop
                        >
                          <Mail class="w-3.5 h-3.5" />
                          <span>返回名片 · 发起交流</span>
                        </RouterLink>
                        <a
                          :href="profileData.githubUrl"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                          @click.stop
                        >
                          <Github class="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      </div>
                      <button
                        type="button"
                        class="w-full py-1.5 text-[11px] text-zinc-400 hover:text-white transition-colors"
                        @click.stop="goToStep(0)"
                      >
                        合上画册，回到封面
                      </button>
                    </div>
                  </div>
                </template>

                <!-- 章节左页：年份 + 章节名 + 1句能力跃迁 + 关键词 -->
                <template v-else>
                  <div class="spine-shadow-left" aria-hidden="true"></div>
                  <div class="h-full px-9 py-9 flex flex-col justify-between overflow-hidden">
                    <div class="flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                      <span>{{ chapters[sheetIndex - 1].period }}</span>
                      <span>{{ chapters[sheetIndex - 1].indexLabel }} / 0{{ chapters.length }}</span>
                    </div>

                    <div class="space-y-5 my-auto">
                      <span class="inline-block text-4xl font-bold font-mono text-zinc-200 select-none">
                        {{ chapters[sheetIndex - 1].indexLabel }}
                      </span>
                      <h2 class="text-2xl font-bold text-zinc-900 tracking-tight leading-snug">
                        {{ chapters[sheetIndex - 1].title }}
                      </h2>
                      <p class="text-[15px] text-zinc-600 leading-relaxed">
                        {{ chapters[sheetIndex - 1].leap }}
                      </p>

                      <div class="flex flex-wrap gap-2 pt-2">
                        <span
                          v-for="kw in chapters[sheetIndex - 1].keywords"
                          :key="kw"
                          class="px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200/80 text-xs font-medium text-zinc-700"
                        >
                          {{ kw }}
                        </span>
                      </div>
                    </div>

                    <div class="flex items-center justify-between text-[11px] text-zinc-400 pt-3 border-t border-zinc-200/70">
                      <span class="font-mono">P.{{ (sheetIndex - 1) * 2 + 1 }}</span>
                      <span>点击左页返回上一章</span>
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </div>
        </div>

        <!-- 桌面端底部翻页控制栏 -->
        <div class="mt-4 flex items-center justify-between w-full max-w-[820px] px-2">
          <button
            type="button"
            :disabled="currentStep === 0"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-zinc-200 text-xs font-semibold text-zinc-700 hover:border-zinc-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            @click="prevStep"
          >
            <ChevronLeft class="w-4 h-4" />
            <span>上一页</span>
          </button>

          <div class="inline-flex items-center gap-2 text-xs text-zinc-500">
            <Keyboard class="w-3.5 h-3.5 text-zinc-400" />
            <span>支持键盘 ← / → 翻页</span>
            <span class="text-zinc-300">·</span>
            <span class="font-mono text-zinc-700 font-semibold">
              {{ currentStep + 1 }} / {{ maxStep + 1 }}
            </span>
          </div>

          <button
            type="button"
            :disabled="currentStep === maxStep"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 text-white text-xs font-semibold hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            @click="nextStep"
          >
            <span>下一页</span>
            <ChevronRight class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- 移动端 (< 768px)：单页全宽 3D 翻卡 -->
      <div class="md:hidden space-y-4">
        <div class="mobile-card-stage">
          <Transition
            :name="flipDirection === 'next' ? 'mobile-flip-next' : 'mobile-flip-prev'"
            mode="out-in"
          >
            <!-- 移动端：封面 -->
            <div
              v-if="currentStep === 0"
              key="mobile-cover"
              class="rounded-3xl bg-zinc-900 text-white p-6 min-h-[400px] flex flex-col justify-between shadow-lg border border-white/10 relative overflow-hidden"
            >
              <div class="flex items-center justify-between">
                <span class="text-[10px] font-semibold tracking-[0.2em] text-amber-400 uppercase">
                  {{ experienceBookData.cover.eyebrow }}
                </span>
                <SunflowerEmblem :size="34" class="rounded-xl ring-1 ring-white/15" />
              </div>

              <div class="space-y-3 my-8">
                <div class="w-10 h-0.5 bg-amber-400"></div>
                <h2 class="text-2xl font-bold tracking-tight leading-snug">
                  <span class="block">{{ experienceBookData.cover.title.split(' · ')[0] }} ·</span>
                  <span class="block">{{ experienceBookData.cover.title.split(' · ')[1] }}</span>
                </h2>
                <p class="text-sm text-zinc-300 leading-relaxed">
                  {{ experienceBookData.cover.subtitle }}
                </p>
                <p class="text-xs font-mono text-amber-300 pt-1">
                  {{ experienceBookData.cover.period }}
                </p>
              </div>

              <button
                type="button"
                class="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-amber-400 text-zinc-950 text-xs font-bold"
                @click="nextStep"
              >
                <span>翻开第一章</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </button>
            </div>

            <!-- 移动端：封底 -->
            <div
              v-else-if="currentStep === maxStep"
              key="mobile-back"
              class="rounded-3xl bg-zinc-900 text-white p-6 min-h-[400px] flex flex-col justify-between shadow-lg border border-white/10"
            >
              <div class="flex items-center justify-between">
                <span class="text-[10px] font-semibold tracking-[0.2em] text-amber-400 uppercase">
                  {{ experienceBookData.backCover.eyebrow }}
                </span>
                <SunflowerEmblem :size="32" class="rounded-xl ring-1 ring-white/15" />
              </div>

              <div class="space-y-3 my-8">
                <p class="text-xl font-bold leading-snug">
                  {{ experienceBookData.backCover.closing }}
                </p>
                <p class="text-sm text-zinc-300 leading-relaxed">
                  {{ experienceBookData.backCover.subClosing }}
                </p>
              </div>

              <div class="space-y-2.5">
                <RouterLink
                  to="/#inquiry"
                  class="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-amber-400 text-zinc-950 text-xs font-bold"
                >
                  <Mail class="w-3.5 h-3.5" />
                  <span>返回名片 · 发起交流</span>
                </RouterLink>
                <a
                  :href="profileData.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 text-white text-xs font-semibold"
                >
                  <Github class="w-3.5 h-3.5" />
                  <span>访问 GitHub</span>
                </a>
              </div>
            </div>

            <!-- 移动端：章节单卡 -->
            <article
              v-else-if="currentChapter"
              :key="currentChapter.id"
              class="rounded-3xl bg-[#FAF8F5] border border-zinc-200 p-6 min-h-[400px] flex flex-col justify-between shadow-md"
            >
              <div>
                <div class="flex items-center justify-between text-xs font-mono text-zinc-400 mb-3">
                  <span>{{ currentChapter.period }}</span>
                  <span>{{ currentChapter.indexLabel }} / 0{{ chapters.length }}</span>
                </div>
                <h2 class="text-xl font-bold text-zinc-900 mb-2">
                  {{ currentChapter.title }}
                </h2>
                <p class="text-xs text-zinc-600 leading-relaxed mb-4">
                  {{ currentChapter.leap }}
                </p>
                <div class="flex flex-wrap gap-1.5 mb-5">
                  <span
                    v-for="kw in currentChapter.keywords"
                    :key="kw"
                    class="px-2.5 py-0.5 rounded-full bg-white border border-zinc-200 text-[11px] font-medium text-zinc-700"
                  >
                    {{ kw }}
                  </span>
                </div>
              </div>

              <div class="space-y-2.5">
                <div
                  v-for="(out, idx) in currentChapter.outputs"
                  :key="idx"
                  class="p-3.5 rounded-2xl bg-white border border-zinc-200/80"
                >
                  <span class="inline-block px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 text-[11px] font-bold mb-1.5">
                    {{ out.metric }}
                  </span>
                  <p class="text-xs text-zinc-700 leading-relaxed">
                    {{ out.detail }}
                  </p>
                </div>
              </div>
            </article>
          </Transition>
        </div>

        <!-- 移动端翻页栏 -->
        <div class="flex items-center justify-between gap-3">
          <button
            type="button"
            :disabled="currentStep === 0"
            class="flex-1 inline-flex items-center justify-center gap-1 py-2.5 rounded-xl bg-white border border-zinc-200 text-xs font-semibold text-zinc-700 disabled:opacity-40"
            @click="prevStep"
          >
            <ArrowLeft class="w-3.5 h-3.5" />
            <span>上一页</span>
          </button>
          <span class="text-xs font-mono text-zinc-500 px-2">
            {{ currentStep + 1 }}/{{ maxStep + 1 }}
          </span>
          <button
            type="button"
            :disabled="currentStep === maxStep"
            class="flex-1 inline-flex items-center justify-center gap-1 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-semibold disabled:opacity-40"
            @click="nextStep"
          >
            <span>下一页</span>
            <ArrowRight class="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>

    <!-- ==================== 模式二：平铺时间轴总览 ==================== -->
    <div v-else class="space-y-5">
      <div class="relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-2.5 sm:before:left-3 before:top-3 before:bottom-3 before:w-px before:bg-zinc-200">
        <article
          v-for="ch in chapters"
          :key="ch.id"
          class="relative bento-card"
        >
          <span
            class="absolute -left-[21px] sm:-left-[27px] top-7 w-3 h-3 rounded-full bg-amber-500 ring-4 ring-[#F6F5F2]"
            aria-hidden="true"
          ></span>

          <div class="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            <div class="md:col-span-5 space-y-2.5">
              <div class="inline-flex items-center gap-2 text-xs font-mono text-zinc-400">
                <span class="font-bold text-amber-700">{{ ch.indexLabel }}</span>
                <span>{{ ch.period }}</span>
              </div>
              <h2 class="text-lg font-bold text-zinc-900">{{ ch.title }}</h2>
              <p class="text-sm text-zinc-600 leading-relaxed">{{ ch.leap }}</p>
              <div class="flex flex-wrap gap-1.5 pt-1">
                <span
                  v-for="kw in ch.keywords"
                  :key="kw"
                  class="px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700 text-xs font-medium"
                >
                  {{ kw }}
                </span>
              </div>
            </div>

            <div class="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                v-for="(out, idx) in ch.outputs"
                :key="idx"
                class="p-4 rounded-2xl bg-[#FAF8F5] border border-zinc-200/70"
              >
                <div class="inline-block px-2.5 py-0.5 rounded-md bg-amber-50 border border-amber-200/70 text-amber-800 text-xs font-bold mb-2">
                  {{ out.metric }}
                </div>
                <p class="text-xs text-zinc-700 leading-relaxed">
                  {{ out.detail }}
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>

      <!-- 时间轴底部收束 CTA -->
      <div class="rounded-3xl bg-zinc-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p class="text-lg font-bold">{{ experienceBookData.backCover.closing }}</p>
          <p class="text-xs sm:text-sm text-zinc-300 mt-1">
            {{ experienceBookData.backCover.subClosing }}
          </p>
        </div>
        <div class="flex items-center gap-2.5 shrink-0">
          <RouterLink
            to="/#inquiry"
            class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 text-xs font-bold transition-colors"
          >
            <Mail class="w-3.5 h-3.5" />
            <span>发起交流</span>
          </RouterLink>
          <a
            :href="profileData.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
          >
            <Github class="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* ===== 桌面端 3D 立体翻页书 ===== */
.book-stage {
  perspective: 2200px;
  -webkit-perspective: 2200px;
}

.book-shell {
  position: relative;
  width: 820px;
  max-width: 100%;
  height: 500px;
  transform-style: preserve-3d;
  -webkit-transform-style: preserve-3d;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.book-closed-front {
  transform: translateX(-25%);
}

.book-open {
  transform: translateX(0);
}

.book-closed-back {
  transform: translateX(25%);
}

.book-edge-right {
  position: absolute;
  top: 8px;
  bottom: 8px;
  left: 50%;
  width: calc(50% + 9px);
  border-radius: 0 18px 18px 0;
  background: repeating-linear-gradient(
    90deg,
    #faf8f5 0px,
    #faf8f5 2px,
    #e4e4e7 2px,
    #e4e4e7 3px
  );
  border: 1px solid #d4d4d8;
  box-shadow: 12px 18px 36px rgba(24, 24, 27, 0.12);
  pointer-events: none;
}

.book-edge-left {
  position: absolute;
  top: 8px;
  bottom: 8px;
  right: 50%;
  width: calc(50% + 9px);
  border-radius: 18px 0 0 18px;
  background: repeating-linear-gradient(
    90deg,
    #faf8f5 0px,
    #faf8f5 2px,
    #e4e4e7 2px,
    #e4e4e7 3px
  );
  border: 1px solid #d4d4d8;
  box-shadow: -12px 18px 36px rgba(24, 24, 27, 0.12);
  pointer-events: none;
}

.book-sheet {
  position: absolute;
  top: 0;
  left: 50%;
  width: 50%;
  height: 100%;
  transform-origin: left center;
  -webkit-transform-origin: left center;
  transform-style: preserve-3d;
  -webkit-transform-style: preserve-3d;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.book-sheet.is-flipped {
  transform: rotateY(-180deg);
}

.sheet-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  overflow: hidden;
}

.sheet-front {
  border-radius: 4px 18px 18px 4px;
}

.sheet-back {
  transform: rotateY(180deg);
  border-radius: 18px 4px 4px 18px;
}

.face-hardcover {
  background: linear-gradient(145deg, #27272a 0%, #18181b 65%, #111113 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.12),
    10px 18px 34px rgba(24, 24, 27, 0.22);
}

.face-hardcover-back {
  background: linear-gradient(215deg, #27272a 0%, #18181b 65%, #111113 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.12),
    -10px 18px 34px rgba(24, 24, 27, 0.22);
}

.face-paper-right {
  background-color: #faf8f5;
  border: 1px solid #e4e4e7;
  border-left: 1px solid #d4d4d8;
}

.face-paper-left {
  background-color: #ffffff;
  border: 1px solid #e4e4e7;
  border-right: 1px solid #d4d4d8;
}

.hardcover-spine {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 22px;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.12) 0%,
    rgba(0, 0, 0, 0.42) 55%,
    rgba(255, 255, 255, 0.06) 100%
  );
  pointer-events: none;
}

.hardcover-spine-right {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 22px;
  background: linear-gradient(
    270deg,
    rgba(255, 255, 255, 0.12) 0%,
    rgba(0, 0, 0, 0.42) 55%,
    rgba(255, 255, 255, 0.06) 100%
  );
  pointer-events: none;
}

.spine-shadow-right {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 28px;
  background: linear-gradient(90deg, rgba(24, 24, 27, 0.09) 0%, rgba(24, 24, 27, 0) 100%);
  pointer-events: none;
}

.spine-shadow-left {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 28px;
  background: linear-gradient(270deg, rgba(24, 24, 27, 0.09) 0%, rgba(24, 24, 27, 0) 100%);
  pointer-events: none;
}

/* ===== 移动端单页 3D 翻卡动效 ===== */
.mobile-card-stage {
  perspective: 1200px;
}

.mobile-flip-next-enter-active,
.mobile-flip-next-leave-active,
.mobile-flip-prev-enter-active,
.mobile-flip-prev-leave-active {
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.mobile-flip-next-enter-from {
  opacity: 0;
  transform: rotateY(22deg) scale(0.98);
}
.mobile-flip-next-leave-to {
  opacity: 0;
  transform: rotateY(-22deg) scale(0.98);
}

.mobile-flip-prev-enter-from {
  opacity: 0;
  transform: rotateY(-22deg) scale(0.98);
}
.mobile-flip-prev-leave-to {
  opacity: 0;
  transform: rotateY(22deg) scale(0.98);
}
</style>
