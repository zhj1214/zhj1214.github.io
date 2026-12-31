<script setup lang="ts">
import { ref } from 'vue'
import BentoCard from '@/components/BentoCard.vue'
import ExperienceEntryBlock from '@/components/ExperienceEntryBlock.vue'
import InquiryBlock from '@/components/InquiryBlock.vue'
import ProfileBlock from '@/components/ProfileBlock.vue'
import ProjectBlock from '@/components/ProjectBlock.vue'
import ServiceBlock from '@/components/ServiceBlock.vue'
import {
  consultingTopics,
  featuredProjects,
  profileData,
} from '@/data/profile'

const inquirySectionRef = ref<HTMLElement | null>(null)

const scrollToInquiry = () => {
  inquirySectionRef.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}
</script>

<template>
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
    <!-- 个人定位名片 -->
    <BentoCard class="lg:col-span-7">
      <ProfileBlock
        :profile="profileData"
        @scroll-to-inquiry="scrollToInquiry"
      />
    </BentoCard>

    <!-- 3D 立体书主推入口卡 -->
    <BentoCard class="lg:col-span-5">
      <ExperienceEntryBlock />
    </BentoCard>

    <!-- 精选实战案例 -->
    <BentoCard class="lg:col-span-12">
      <ProjectBlock :projects="featuredProjects" />
    </BentoCard>

    <!-- 可聊方向 -->
    <BentoCard class="lg:col-span-7">
      <ServiceBlock :topics="consultingTopics" />
    </BentoCard>

    <!-- 轻量交流入口 -->
    <div id="inquiry" ref="inquirySectionRef" class="lg:col-span-5">
      <BentoCard class="h-full border-amber-200/70">
        <InquiryBlock :profile="profileData" />
      </BentoCard>
    </div>
  </div>
</template>
