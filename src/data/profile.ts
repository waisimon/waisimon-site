export interface FocusArea {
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
  xHandle: '@simonwai168',
  xUrl: 'https://x.com/simonwai168',
  githubUrl: 'https://github.com/waisimon',
  location: 'Hong Kong',
  updatedAt: '2026-12-28',
  title: 'Waisimon — Local-First Builder & AI Systems Architect',
  description:
    'Independent builder & full-stack / AI systems architect based in Hong Kong. Focused on Local-First Agent systems, edge-first apps, and high-leverage indie engineering. Open to like-minded collaborators.',
};

export const MANIFESTO = {
  heroLead:
    '獨立建造者、全棧與 AI 系統架構師。專注於 Local-First Agent 系統、邊緣雲端應用與跨平台獨立軟件，相信用 AI 拉高個人創造上限，而非量產平庸內容。',
  heroEn:
    'Independent builder & AI systems architect based in Hong Kong. Focused on Local-First Agent architecture, edge-first apps, and high-leverage indie engineering — open to like-minded collaborators.',
  whoIAm: [
    '我是 Simon（waisimon），長期深耕全棧軟件工程、移動端與邊緣雲端架構，現居香港。',
    '我是一個相信「自己出試卷」的 Builder：比起停留在概念討論，我更習慣把想法親手做成能 24/7 穩定運行的系統——從底層 Go 服務、Web / Mobile 跨平台介面，到 Cloudflare 邊緣基礎設施與本地 AI 模型編排。我偏好 Local-First、極簡可控、零雲端鎖定的工程哲學。',
  ],
  whatImBuilding: [
    {
      title: 'Local-First AI Agent 系統架構',
      desc: '以 Go、TypeScript / React、Capacitor 與 MCP 打造本地優先的 Multi-Agent 編排層，整合持久記憶、自動化 Routine、安全邊界與多裝置協作，把重複交差的工作交給 AI，把精力留給 99 分的長期創造。',
    },
    {
      title: '邊緣優先（Edge-First）與跨平台獨立應用',
      desc: '結合 Cloudflare（Workers / D1 / R2 / Tunnel）、React / TypeScript 與 Capacitor 移動端，探索極小團隊如何透過自動化 CI/CD 與輕量架構，低成本、穩定地打造實用工具與互動產品。',
    },
    {
      title: '公開工程筆記（/notes）',
      desc: '以「刷牙化」節奏記錄真實架構取捨：Multi-Agent 系統減法、本地硬件與邊緣雲端混搭、以及獨立軟件工程的長期維護心得。',
    },
  ],
  vision: [
    '未來 3–10 年，個人與極小團隊的軟件生產力會被 AI 徹底重寫。我不追逐短期風口，而是專注於兩個長期命題：',
    '1. 個人主權的 AI 基礎設施：讓每個建造者都擁有可控、私密、能長期累積記憶與技能的本地優先系統，而不是把所有工作流鎖死在單一 SaaS 裡。',
    '2. 極致小團隊的 99 分作品：用系統工程與 AI 把重複勞動壓到最低，把人類的審美、判斷力與耐心集中到少數值得做很多年的方向上。',
  ],
  buying: [
    {
      role: '產品品味與設計夥伴（UI/UX、視覺、互動設計）',
      detail: '能把硬核系統轉化成讓人一用就愛上的介面、動效與體驗。',
    },
    {
      role: '懂增長、敘事與社區營運的獨立夥伴',
      detail: '能幫好產品找到真正需要它的第一批用戶，重視長期口碑而非一次性流量。',
    },
    {
      role: '同樣在造東西的 AI / 系統工程師與獨立開發者',
      detail: '對 Local-First、Agent 架構、邊緣計算或跨平台應用有實戰經驗，歡迎交換踩坑筆記、互相審視架構，甚至聯手探索新方向。',
    },
    {
      role: '垂直領域的深度問題提出者',
      detail: '手上有真實痛點與行業認知，缺一個能把系統從 0 到 1 穩定落地的技術合夥人。',
    },
  ],
  selling: [
    {
      title: '從 0 到 1 的全棧與 AI 系統落地',
      detail: 'Go、TypeScript / React、Capacitor 跨平台移動端、Cloudflare（Workers / D1 / R2 / Tunnel）與 Multi-Agent 自動化架構，能把模糊想法快速變成可上線、可維護的真實系統。',
    },
    {
      title: '高槓桿工程化與自動化基建',
      detail: 'CI/CD、跨平台打包分發、安全邊界設計，以及讓小團隊事半功倍的 AI 協作開發工作流。',
    },
    {
      title: '坦誠的架構與產品深度對談',
      detail: '如果你也在探索有趣的獨立方向或 AI 系統，我很樂意就技術取捨、系統減法或合作機會直接交流。',
    },
  ],
};

export const FOCUS_AREAS: FocusArea[] = [
  {
    name: 'Local-First Multi-Agent Systems',
    tagline: '本地優先的個人 AI 系統編排、持久記憶與安全邊界',
    status: 'Core Focus',
    summary:
      '探索如何以單一輕量網關統一編排多個 Coding Agents、長駐任務、記憶層與可插拔工具，實現零雲端鎖定、多節點協作與可驗證的自動化工作流。',
    stack: ['Go', 'TypeScript / React', 'MCP', 'Tailscale', 'SQLite / D1'],
    highlights: [
      '清晰的 Kernel vs. Capabilities 架構分層與自動化 Guardrails',
      '統一插件／Sidecar 生命週期與最小權限安全設計',
      '可觀測性、技能淘汰機制（GC）與低成本回歸測試',
    ],
  },
  {
    name: 'Edge-First Web & Mobile Engineering',
    tagline: '極小團隊的跨平台移動應用、互動產品與邊緣後端架構',
    status: 'Active',
    summary:
      '以 Cloudflare 邊緣基礎設施配合跨平台移動端方案，建立從原型設計、自動化測試到持續分發的低運維工程流水線。',
    stack: ['TypeScript', 'React', 'Astro', 'Capacitor (iOS / Android)', 'Cloudflare Workers / D1 / R2', 'GitHub Actions'],
    highlights: [
      '零伺服器運維成本的全球邊緣部署與資料儲存架構',
      '端到端自動化構建、簽名與發版流水線',
    ],
  },
  {
    name: 'AI-Readable Independent Web',
    tagline: '同時為人類與 AI Agent 設計的極簡長文本站點與輸出流',
    status: 'Open Source',
    summary:
      '以純靜態 Astro 配合構建時自動產生的 /llms.txt、/llms-full.txt 與 RSS，將日常工程覆盤沉澱為長期可被搜尋與理解的公開知識資產。',
    stack: ['Astro', 'TypeScript', 'Cloudflare Workers Assets', 'llms.txt'],
    highlights: [
      '單一資料源同步輸出語義 HTML 與 UTF-8 純文本 AI 索引',
      'Git 驅動的輕量內容發布節奏',
    ],
  },
];

export const NOW_DATA = {
  period: '2026 年 12 月',
  focus: [
    '收斂精力：把注意力聚焦在 1–2 個值得長期打磨到 99 分的核心方向。',
    '建立對外公開節奏：透過 waisimon.com/notes 與 X (@simonwai168) 持續輸出真實的系統架構與獨立開發覆盤。',
    '深化 Local-First Agent 架構的可靠性、安全邊界與系統減法。',
    '主動連結香港及華語圈／全球的同頻 Builder、設計師與產品合作者。',
  ],
  exploring: [
    'Multi-Agent 系統的長期記憶品質與評估基準（Eval & Regression Harness）',
    '本地 Apple Silicon 推論與邊緣雲端（Cloudflare Workers / D1 / R2）的混合架構',
    '極小團隊獨立軟件與互動產品的長期可持續模式',
  ],
};
