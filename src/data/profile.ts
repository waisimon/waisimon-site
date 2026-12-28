export interface ProjectItem {
  name: string;
  tagline: string;
  status: string;
  summary: string;
  stack: string[];
  highlights: string[];
}

export const SITE = {
  handle: 'waisimon',
  name: 'Simon (waisimon)',
  domain: 'waisimon.com',
  url: 'https://waisimon.com',
  email: 'hi@waisimon.com',
  xHandle: '@waisimon',
  xUrl: 'https://x.com/waisimon',
  githubUrl: 'https://github.com/waisimon',
  location: 'Hong Kong',
  updatedAt: '2026-12-28',
  title: 'Waisimon — Local-First Builder & AI Systems Architect',
  description:
    'Independent builder & full-stack / AI systems architect. Building a Local-First Personal Agent OS and high-leverage indie software. Open to like-minded collaborators.',
};

export const MANIFESTO = {
  heroLead:
    '獨立建造者、全棧與 AI 系統架構師。正在打造 Local-First 的個人 Agent OS 與高槓桿獨立產品，相信用 AI 拉高個人創造上限，而非量產平庸內容。',
  heroEn:
    'Independent builder & AI systems architect based in Hong Kong. Building a Local-First Personal Agent OS and high-leverage indie software — looking for like-minded collaborators.',
  whoIAm: [
    '我是 Simon（waisimon），長期深耕全棧軟件工程、移動端與邊緣雲端架構，現居香港。',
    '我是一個相信「自己出試卷」的 Builder：比起停留在概念討論，我更習慣把想法親手做成能 24/7 穩定運行的系統——從底層 Go 服務、Web / Mobile 跨平台介面，到 Cloudflare 邊緣基礎設施與本地 AI 模型編排。我偏好 Local-First、極簡可控、零雲端鎖定的工程哲學。',
  ],
  whatImBuilding: [
    {
      title: 'Local-First Personal Agent OS',
      desc: '一套單一 Go Binary 驅動的個人 AI 作業系統（Web + Capacitor iOS/Android + 雙機協作），統一編排多個 Coding Agents、長駐任務、持久記憶、自動化 Routine 與可插拔 Sidecar 插件，把重複交差的工作交給 AI，把精力留給 99 分的長期創造。',
    },
    {
      title: '獨立產品與遊戲實驗（CHW 天工）',
      desc: '探索極小團隊如何借助 AI 工程化流水線（CI/CD、自動化測試與邊緣部署），穩定打磨有溫度的獨立遊戲與實用個人 App（Cloudflare Workers / D1 / R2 + Capacitor）。',
    },
    {
      title: '公開工程筆記（/notes）',
      desc: '以「刷牙化」節奏記錄真實架構取捨：Multi-Agent 系統減法、本地硬件與邊緣雲端混搭、以及個人獨立軟件的長期維護心得。',
    },
  ],
  vision: [
    '未來 3–10 年，個人與極小團隊的軟件生產力會被 AI 徹底重寫。我不追逐短期風口，而是專注於兩個長期命題：',
    '1. 個人主權的 AI 基礎設施：讓每個建造者都擁有可控、私密、能長期累積記憶與技能的個人 Agent OS，而不是把所有工作流鎖死在單一 SaaS 裡。',
    '2. 極致小團隊的 99 分作品：用系統工程與 AI 把重複勞動壓到最低，把人類的審美、判斷力與耐心集中到少數值得做很多年的產品上。',
  ],
  buying: [
    {
      role: '產品品味與設計夥伴（UI/UX、視覺、遊戲美術）',
      detail: '能把硬核系統轉化成讓人一用就愛上的介面、動效與體驗。',
    },
    {
      role: '懂增長、敘事與社區營運的獨立夥伴',
      detail: '能幫好產品找到真正需要它的第一批用戶，重視長期口碑而非一次性流量。',
    },
    {
      role: '同樣在造東西的 AI / 系統工程師與獨立開發者',
      detail: '對 Local-First、Agent 架構、邊緣計算或獨立遊戲有實戰經驗，歡迎交換踩坑筆記、互相審視架構，甚至聯手做專案。',
    },
    {
      role: '垂直領域的深度問題提出者',
      detail: '手上有真實痛點與行業認知，缺一個能把系統從 0 到 1 穩定落地的技術合夥人。',
    },
  ],
  selling: [
    {
      title: '從 0 到 1 的全棧與 AI 系統落地',
      detail: 'Go、TypeScript / React、Capacitor 跨平台移動端、Cloudflare（Workers / D1 / R2 / Tunnel）與 Multi-Agent 自動化架構，能把模糊想法快速變成可上線、可維護的真實產品。',
    },
    {
      title: '高槓桿工程化與自動化基建',
      detail: 'CI/CD、跨平台打包分發、安全邊界設計，以及讓小團隊事半功倍的 AI 協作開發工作流。',
    },
    {
      title: '坦誠的架構與產品深度對談',
      detail: '如果你也在做有趣的獨立產品或 AI 系統，我很樂意就技術取捨、系統減法或合作方向直接交流。',
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    name: 'Local-First Personal Agent OS',
    tagline: '單一 Go Binary 驅動的個人 AI 作業系統與 Multi-Agent 編排層',
    status: 'Active Flagship',
    summary:
      '將多個 Coding Agents、持久記憶、排程 Routine、安全 Vault 與可插拔 Sidecar 統一在一個零雲端鎖定的本地網關內，支援 24/7 主節點與筆電助理節點協作，以及 iOS / Android 原生殼。',
    stack: ['Go', 'React / TypeScript', 'Capacitor', 'MCP', 'Tailscale', 'Cloudflare D1 / R2'],
    highlights: [
      '嚴格的 Kernel vs. Capabilities 架構邊界與自動化 Guardrails',
      '統一 Sidecar 生命週期與宣告式外部插件註冊',
      'Skill Telemetry 與自動 GC 機制，防止 Prompt 與工具膨脹',
    ],
  },
  {
    name: 'CHW 天工 — Indie Game & App Factory',
    tagline: '極小團隊的 AI 工程化獨立遊戲與移動應用實戰線',
    status: 'Building',
    summary:
      '探索一人與極小團隊如何透過自動化構建、測試與分發流水線，持續打磨桌面卡牌肉鴿等獨立遊戲與日常實用移動端工具。',
    stack: ['TypeScript', 'HTML5 Canvas / WebGL', 'Capacitor Android / iOS', 'GitHub Actions', 'Cloudflare Workers'],
    highlights: [
      '從原型設計到簽名打包與 OTA 分發的端到端自動化流水線',
      '輕量級邊緣後端與極低運維成本設計',
    ],
  },
  {
    name: 'waisimon.com（本網站）',
    tagline: '為人類與 AI Agent 同時設計的極簡獨立站模板',
    status: 'Open Source',
    summary:
      '零 JS 負擔的純靜態 Astro 站點，內建構建時自動產生的 /llms.txt、/llms-full.txt 與 RSS，作為個人長期公開檔案與筆記主場。',
    stack: ['Astro', 'TypeScript', 'Cloudflare Pages', 'llms.txt'],
    highlights: [
      '單一資料源同步輸出語義 HTML 與 LLM-readable 純文本',
      '支援 Git + AI 工作流定期發布脫敏實戰筆記',
    ],
  },
];

export const NOW_DATA = {
  period: '2026 年 12 月',
  focus: [
    '收斂戰線：把精力從零散工具收攏到 1–2 個值得打磨到 99 分的旗艦主線。',
    '建立對外公開節奏：透過 waisimon.com/notes 與 X (@waisimon) 持續輸出真實的系統架構與獨立開發覆盤。',
    '深化 Local-First Agent OS 的可靠性與架構減法（Kernel 純度、自動化驗證與雙機協作）。',
    '主動連結香港及華語圈／全球的同頻 Builder、設計師與產品合作者。',
  ],
  exploring: [
    'Multi-Agent 系統的長期記憶品質與評估基準（Eval & Regression Harness）',
    '本地 Apple Silicon 推論與邊緣雲端（Cloudflare Workers / D1 / R2）的混合架構',
    '小團隊獨立遊戲與消費級工具產品的商業化閉環',
  ],
};
