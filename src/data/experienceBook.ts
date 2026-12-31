export interface BookOutput {
  metric: string
  detail: string
}

export interface ExperienceChapter {
  id: string
  indexLabel: string
  period: string
  title: string
  leap: string
  keywords: string[]
  outputs: BookOutput[]
}

export interface ExperienceBookData {
  cover: {
    eyebrow: string
    title: string
    subtitle: string
    period: string
    edition: string
  }
  chapters: ExperienceChapter[]
  backCover: {
    eyebrow: string
    closing: string
    subClosing: string
  }
}

// 3D 立体书：1 封面 + 5 跨页 + 1 封底，页数由 chapters 长度驱动
export const experienceBookData: ExperienceBookData = {
  cover: {
    eyebrow: 'SUNFLOWER · MONOGRAPH',
    title: 'Sunflower · 工程进化手记',
    subtitle: '10+ 年工程实践（2013–2026）',
    period: '2013–2026',
    edition: '精装架构版 · 5 跨页',
  },
  chapters: [
    {
      id: 'client-start-refactor',
      indexLabel: '01',
      period: '2013–2018',
      title: '客户端起步与重构',
      leap: '从杭州 iOS 原生开发多款上架应用起步，进而完成 Objective-C 遗留架构的深度重构。',
      keywords: ['iOS 原生开发', '应用上架', 'Objective-C', '遗留架构重构'],
      outputs: [
        {
          metric: 'iOS 原生开发',
          detail: '在杭州从事 iOS 原生开发，完成多款应用上架。',
        },
        {
          metric: 'Objective-C 遗留架构',
          detail: '对 Objective-C 遗留架构进行深度重构，夯实客户端工程基础。',
        },
      ],
    },
    {
      id: 'zero-to-one-management',
      indexLabel: '02',
      period: '2018–2022',
      title: '从 0 到 1 与技术管理',
      leap: '担任技术经理，主导会员运营 SaaS 从 0 到 1 落地，并带团队约 2 年。',
      keywords: ['技术经理', '会员运营 SaaS', '0-1 落地', '团队管理'],
      outputs: [
        {
          metric: '会员运营 SaaS 0-1',
          detail: '作为技术经理，主导会员运营 SaaS 从 0 到 1 落地。',
        },
        {
          metric: '带团队约 2 年',
          detail: '承担技术管理职责，带团队约 2 年。',
        },
      ],
    },
    {
      id: 'micro-frontend-observability',
      indexLabel: '03',
      period: '2022–2023',
      title: '微前端与可观测基建',
      leap: '主导 qiankun 微前端架构与自研监控 SDK，线上问题平均定位耗时约 5 分钟。',
      keywords: ['qiankun', '微前端', '自研监控 SDK', '可观测性'],
      outputs: [
        {
          metric: 'qiankun 微前端架构',
          detail: '主导 qiankun 微前端架构落地，统一多应用的接入与协作方式。',
        },
        {
          metric: '定位耗时约 5 分钟',
          detail: '自研监控 SDK，线上问题平均定位耗时约 5 分钟。',
        },
      ],
    },
    {
      id: 'frontend-refactor-foundation',
      indexLabel: '04',
      period: '2023–2025',
      title: '高复杂度前端重构与工程底座',
      leap: '推进 Vue 2 → Nuxt 4 迁移，沉淀复用 3+ 中后台的统一脚手架与多端国际化工具链，并完成个人项目 Prism。',
      keywords: ['Vue 2 → Nuxt 4', '统一脚手架', '国际化工具链', 'Prism'],
      outputs: [
        {
          metric: 'Vue 2 → Nuxt 4 迁移',
          detail: '完成高复杂度前端的 Vue 2 → Nuxt 4 迁移，并建设多端国际化工具链。',
        },
        {
          metric: '复用 3+ 中后台',
          detail: '沉淀复用 3+ 中后台的统一脚手架；个人项目 Prism 为多端统一架构实践。',
        },
      ],
    },
    {
      id: 'ai-native-engineering',
      indexLabel: '05',
      period: '2025–2026',
      title: 'AI 原生研发工程化',
      leap: '沉淀 46 条 Cursor Rules 与 8 个 Skills，搭建多 Agent 查改分离研发流水线。',
      keywords: ['Cursor Rules', 'Skills', '多 Agent', '查改分离'],
      outputs: [
        {
          metric: '46 条 Cursor Rules · 8 个 Skills',
          detail: '将研发规范与常用流程沉淀为 46 条 Cursor Rules 和 8 个 Skills。',
        },
        {
          metric: '多 Agent 查改分离',
          detail: '搭建多 Agent 查改分离研发流水线，让实现与审查相互独立。',
        },
      ],
    },
  ],
  backCover: {
    eyebrow: 'EPILOGUE',
    closing: '轻咨询：AI 研发工作流落地 / 复杂前端架构治理',
    subClosing: '欢迎通过 GitHub 联系，交流 AI 研发工作流落地与复杂前端架构治理。',
  },
}
