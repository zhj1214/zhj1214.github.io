// TODO(待Berry填写公开邮箱): 填写公开邮箱后将自动激活 mailto 直联与一键复制交互；留空时优雅降级不渲染坏链接
export const PUBLIC_EMAIL = ''

export interface ProfileData {
  name: string
  tagline: string
  bio: string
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
  tagline: 'AI 原生全栈工程师 · Go / Vue / 多 Agent 工程化',
  bio: '10 年全栈架构实战，专注 Go 后端、Vue 3 多端工程与企业级多 Agent 研发工作流落地，把前沿 AI 变成稳定可交付的工程生产力。',
  location: '中国 · 杭州',
  availability: '开放轻量技术交流与架构咨询',
  skills: [
    'Go',
    'Vue 3',
    'TypeScript',
    'AI Agent 工程化',
    '多端全栈',
    '架构设计',
  ],
  githubUrl: 'https://github.com/zhj1214',
  email: PUBLIC_EMAIL,
}

export const featuredProjects: ProjectItem[] = [
  {
    id: 'prism-multi-end',
    title: 'Prism 多端统一架构',
    role: '架构师 & 核心开发',
    achievement: '减少 60% 跨端重复开发工作量',
    description:
      '面向多业务线抽象跨端统一工程底座与组件规范，打通 Web、H5 与管理后台的研发与构建流水线。',
    techStack: ['Vue 3', 'TypeScript', 'Vite'],
  },
  {
    id: 'high-concurrency-commerce',
    title: '高并发核心交易与活动链路重构',
    role: '全栈技术负责人',
    achievement: '核心页面转化率 +40%',
    description:
      '主导核心链路首屏渲染提速、接口聚合优化与高并发稳定性加固，显著缩短端到端交互延迟。',
    techStack: ['Go', 'Vue 3', '性能治理'],
  },
  {
    id: 'multi-agent-governance',
    title: '多 Agent 查改分离工程治理与自动化审计工作台',
    role: 'AI 研发工作流负责人',
    achievement: '需求到提测闭环提效 3x，零生产误操作',
    description:
      '设计「规划-实现-独立审查」查改分离的多 Agent 协同体系，串联 OpenSpec 规范、Git Worktree 并发隔离与构建门禁校验。',
    techStack: ['多 Agent', 'OpenSpec', '工程治理'],
  },
  {
    id: 'figma-h5-visual-loop',
    title: 'Figma 到多端 H5 的 AI 视觉闭环',
    role: '前端工程化负责人',
    achievement: '单页高保真还原周期缩短 70%',
    description:
      '沉淀基于 Figma MCP、3x→WebP 资产流水线与 375px 无头视觉比对的自动化交付技能，实现可复用的像素级还原。',
    techStack: ['Figma MCP', 'Nuxt / Vue', 'Playwright'],
  },
]

export const consultingTopics: ConsultingTopic[] = [
  {
    id: 'ai-workflow',
    title: 'AI 研发工作流落地',
    subtitle: '从工具尝鲜到团队级可控交付',
    points: [
      '多 Agent 角色分工与查改分离治理',
      'OpenSpec 需求规范化与自动化自检闭环',
    ],
  },
  {
    id: 'architecture',
    title: '技术架构与工程咨询',
    subtitle: '面向中大型业务的可演进底座',
    points: [
      'Go + Vue 3 全栈架构设计与性能瓶颈诊断',
      '多端统一组件底座与前端工程化提效',
    ],
  },
]
