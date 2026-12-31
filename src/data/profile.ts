// 公开邮箱暂不公开：保持为空，页面仅保留 GitHub 联系入口，不渲染任何邮件链接
export const PUBLIC_EMAIL = ''

export interface ProfileData {
  name: string
  tagline: string
  bio: string
  years: string
  location: string
  availability: string
  skills: string[]
  githubUrl: string
  email: string
}

export interface ProjectItem {
  id: string
  title: string
  role: string
  achievement: string
  description: string
  techStack: string[]
  /** 可选外链；留空时卡片不渲染任何链接或按钮 */
  link?: string
}

export interface ConsultingTopic {
  id: string
  title: string
  subtitle: string
  points: string[]
}

export const profileData: ProfileData = {
  name: 'Sunflower',
  tagline: '资深前端架构师 / AI 原生研发工程化实践者',
  bio: '专注复杂业务架构演进、多端工程基座搭建，以及可落地的 AI 多 Agent 研发工作流。',
  years: '10+ 年工程实践（2013–2026）',
  location: '中国 · 杭州',
  availability: '开放轻量技术交流与架构咨询',
  skills: [
    '前端架构',
    'Vue / Nuxt',
    'TypeScript',
    '多端工程基座',
    '工程化',
    'AI 多 Agent 研发工作流',
  ],
  githubUrl: 'https://github.com/zhj1214',
  email: PUBLIC_EMAIL,
}

// 首页 3 张横向王牌卡片；Prism 仅作文字介绍，不配置任何仓库链接
export const featuredProjects: ProjectItem[] = [
  {
    id: 'ai-native-workflow',
    title: 'AI 原生研发工作流体系',
    role: 'AI 原生研发工程化实践者',
    achievement: '46 条 Cursor Rules + 8 个 Skills',
    description:
      '沉淀 46 条 Cursor Rules 与 8 个 Skills，搭建查改分离的多 Agent 研发流水线，让 AI 研发过程可控、可审查、可复用。',
    techStack: ['Cursor Rules', 'Skills', '多 Agent', '查改分离'],
  },
  {
    id: 'frontend-architecture-foundation',
    title: '大型前端架构演进与工程基座',
    role: '前端架构师',
    achievement: 'Vue 2 → Nuxt 4 渐进迁移',
    description:
      '主导复杂交易 PC 端 Vue 2 → Nuxt 4 渐进迁移，沉淀复用 3+ 中后台的统一脚手架与多端国际化工具链。',
    techStack: ['Vue 2', 'Nuxt 4', '统一脚手架', '国际化工具链'],
  },
  {
    id: 'prism-multi-end',
    title: 'Prism 多端统一架构',
    role: '个人独立工程作品',
    achievement: 'Nuxt 4 + Flutter + Fastify',
    description:
      '基于 Nuxt 4、Flutter 与 Fastify 搭建的多端统一架构个人独立工程作品，仅作文字介绍。',
    techStack: ['Nuxt 4', 'Flutter', 'Fastify'],
  },
]

export const consultingTopics: ConsultingTopic[] = [
  {
    id: 'ai-workflow',
    title: 'AI 研发工作流落地',
    subtitle: '从工具尝鲜到可落地的团队研发流水线',
    points: [
      'Cursor Rules 与 Skills 的规范化沉淀',
      '多 Agent 查改分离研发流水线搭建',
    ],
  },
  {
    id: 'architecture',
    title: '复杂前端架构治理',
    subtitle: '面向复杂业务的架构演进与工程基座',
    points: [
      '大型前端渐进迁移与架构演进路径梳理',
      '多端工程基座、统一脚手架与国际化工具链治理',
    ],
  },
]
