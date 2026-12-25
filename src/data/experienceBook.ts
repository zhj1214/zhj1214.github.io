// TODO(待Berry替换为真实节点): 以下为严格脱敏的能力演进骨架示例，待确认真实年份与代表成果后一键替换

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

export const experienceBookData: ExperienceBookData = {
  cover: {
    eyebrow: 'SUNFLOWER · MONOGRAPH',
    title: '个人经历画册',
    subtitle: 'AI 原生全栈工程师的十年工程演进',
    period: '2016 — 2026',
    edition: '精装架构版 · 4 章节',
  },
  chapters: [
    {
      id: 'foundation',
      indexLabel: '01',
      period: '2016 — 2019',
      title: '全栈工程底座',
      leap: '从单一页面实现走向前后端一体化交付，建立可维护的工程规范意识。',
      keywords: ['全栈交付', '工程规范', '系统稳定'],
      outputs: [
        {
          metric: '0 → 1 完整交付',
          detail: '主导核心业务 Web 与后台管理系统搭建，支撑高可用日常迭代。',
        },
        {
          metric: '迭代效率 +35%',
          detail: '沉淀基础组件库与前后端接口契约，减少联调返工成本。',
        },
      ],
    },
    {
      id: 'prism-architecture',
      indexLabel: '02',
      period: '2019 — 2022',
      title: '多端统一架构 Prism',
      leap: '抽象跨端共性能力，打造兼顾研发效率与线上体验的多端底座。',
      keywords: ['多端架构', 'Vue 3', '性能治理'],
      outputs: [
        {
          metric: '跨端工作量 -60%',
          detail: '落地多端统一工程架构与公共能力层，统一 Web / H5 / 后台规范。',
        },
        {
          metric: '核心转化率 +40%',
          detail: '主导高并发链路首屏渲染与交互性能优化，显著提升关键指标。',
        },
      ],
    },
    {
      id: 'enterprise-ai-rag',
      indexLabel: '03',
      period: '2022 — 2024',
      title: '企业级 AI 应用与 RAG 落地',
      leap: '将大模型能力工程化接入真实业务，探索检索增强与可控生成。',
      keywords: ['RAG 检索', 'Go 微服务', 'AI 工程化'],
      outputs: [
        {
          metric: '检索响应提速 50%',
          detail: '构建企业级知识库与 RAG 问答链路，提升复杂业务查询准确度。',
        },
        {
          metric: '多场景生产上线',
          detail: '结合 Go 后端服务与流式前端交互，完成 AI 辅助提效工具落地。',
        },
      ],
    },
    {
      id: 'multi-agent-system',
      indexLabel: '04',
      period: '2024 — 2026',
      title: 'AI 原生多 Agent 研发体系',
      leap: '以多 Agent 查改分离与规范驱动重塑软件研发与视觉交付流水线。',
      keywords: ['多 Agent', 'OpenSpec', '视觉闭环'],
      outputs: [
        {
          metric: '研发闭环提效 3x',
          detail: '搭建「规划-开发-独立审查」多 Agent 工作台，强化红线门禁与隔离。',
        },
        {
          metric: '还原周期缩短 70%',
          detail: '打通 Figma MCP 到 375px 无头视觉比对闭环，稳定输出高保真页面。',
        },
      ],
    },
  ],
  backCover: {
    eyebrow: 'EPILOGUE',
    closing: '保持工程敬畏，把前沿 AI 变成可靠的生产力。',
    subClosing: '欢迎就 AI 研发工作流落地、全栈架构演进展开轻量交流。',
  },
}
