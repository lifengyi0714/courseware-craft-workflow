// 课程内容数据与引擎完全分离：AI 制作课件时只需生产此文件与 theme.css
window.COURSEWARE_DATA = {
  meta: {
    title: "企业现场培训 · HTML 交互课件样页演示",
    edition: "Lite (5-Slide Sample)"
  },
  slides: [
    {
      id: "cover",
      type: "cover",
      chapter: "",
      pureCover: true,
      badge: "COURSEWARE CRAFT WORKFLOW · LITE DEMO",
      title: "离线 HTML 交互课件标准样页",
      subtitle: "16:9 固定画布等比缩放 · 内容零篡改 · 翻页器步进控制 · 按 → 或空格开始演示"
    },
    {
      id: "chapter-1",
      type: "chapter",
      chapter: "第一章：工作流核心理念",
      number: "01",
      title: "为什么离线 HTML 课件更适合正式培训？",
      description: "摆脱固定模板与字体错乱，在同一份本地文件夹中实现高可读投影、讲师现场可控与客户快速定制。"
    },
    {
      id: "knowledge-1",
      type: "knowledge",
      chapter: "第一章：工作流核心理念",
      title: "三层解耦：让 AI 稳定产出 50+ 页大课",
      lead: "按翻页器逐条揭示核心架构（点击任意知识块可浮层放大）",
      steps: [
        {
          index: "STEP 01",
          heading: "内核引擎只读化",
          text: "把翻页、缩放、黑屏、双屏与备课台沉淀为稳定底座，AI 无需每次从零手写交互逻辑。"
        },
        {
          index: "STEP 02",
          heading: "课程内容结构化",
          text: "全部原文、讲师备注与步进顺序集中保存在 slides-data.js，方便逐页核对与零篡改审计。"
        },
        {
          index: "STEP 03",
          heading: "视觉主题变量化",
          text: "通过 CSS 变量切换企业品牌色与字体栈，兼顾统一视觉规范与多样化页面版式。"
        }
      ]
    },
    {
      id: "case-1",
      type: "case",
      chapter: "第二章：现场授课实战",
      title: "真实场景：客户开课前 10 分钟临时加案例",
      lead: "传统 PPT 改完还要重排投影比例，而交互课件支持现场无痕定制",
      points: [
        "1920×1080 逻辑画布等比缩放，换投影仪不跑版、不折字。",
        "Pro 版支持按 P/H 打开备课台，Ctrl+V 贴图新增 4 种版式案例。",
        "所有定制通过本地存储持久化，不污染原始课件文件。"
      ],
      quote: "“正式授课画面绝不出现编辑按钮或常驻连接标签，把干扰降到零。”",
      visualTitle: "开源版 vs Skill Pay Pro",
      visualMetrics: [
        "开源 Lite：覆盖 Step 1–3 盘点、规划与 5 页样页",
        "Skill Pay Pro：解锁全课批量生产 + 备课台/DIY/双屏提词器",
        "自动质检：Playwright 11 项全页溢出与裂图巡检"
      ]
    },
    {
      id: "practice-1",
      type: "practice",
      chapter: "第三章：课堂互动与验收",
      title: "互动验收：试试当前页的翻页器与快捷键",
      question: "在正式交付整门 HTML 交互课件前，以下哪三项必须通过真实环境实测？",
      options: [
        "A. 在 Edge 中双击本地 HTML，确认无 CDN 依赖、图片与音视频路径全部有效。",
        "B. 逐页检查 1920×1080 投影画面，确认无文本溢出、无遮挡、无单字孤行。",
        "C. 双窗口实测双屏同步（R/C）与视频页单击播停、快速双击翻页。"
      ],
      answer: "结论：A、B、C 三项全部为必测项！未经实际运行测试，绝不声称全部功能已完成。"
    }
  ]
};
