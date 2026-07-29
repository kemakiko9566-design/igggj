# LOVE DOG INTERNATIONAL — 全栈升级迁移规划 (MIGRATION PLAN)

> 目标：从静态交互原型 (Static Prototype) 升级为真实可运行社区平台 (Full Stack MVP)。
> 升级原则：小步迁移、每阶段可运行、每阶段 git commit、保持可回滚、禁止重新设计 UI。

---

## 0. 当前状态快照 (Phase 0)

- **技术栈（现状）**：Vanilla HTML/CSS/JS，无构建步骤；GSAP 3.12.5 + Lenis 1.0.42（CDN）；Google Fonts；localStorage 持久化。
- **视觉系统（冻结，禁止改动）**：
  - 4 色：Black `#050505` / Blood Red `#B11226` / Bone White `#F2F2F0` / Toxic Green `#39FF14`
  - 字体：Cinzel（哥特标题）/ Bebas Neue（工业标签）/ Inter（正文）/ JetBrains Mono（数据）
  - 美学：Gothic Underground Terminal；90% 稳定 UI / 10% 数字腐蚀（glitch / data ghost / scanline / border flicker）
  - 源文件：`css/style.css`（设计 token 唯一真源）、`index.html`（结构真源）、`js/*`（行为）
- **回滚锚点**：当前 master HEAD = `11b53302a4c391b109a185a4cc2e3684ce7516d3`
  - 注：本开发沙箱的 git 无法创建新分支/标签（写入引用被静默丢弃），故以该 commit hash 作为不可变锚点。在真实环境中可执行 `git branch release/static-prototype 11b5330` 建立分支锚点。

---

## 1. 目标技术栈（固定）

| 层 | 选型 |
|----|------|
| Frontend | Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + GSAP |
| Backend | Supabase (Auth / PostgreSQL / Storage / Realtime) |
| Community | Discourse Integration (SSO + API) |
| AI | OpenAI API / DeepSeek API |
| Database | PostgreSQL + pgvector |
| Deploy | Vercel + Supabase |

**开发原则**
1. 优先使用成熟开源方案，禁止重复造轮子。
2. 每完成一个阶段必须 `git commit`（若环境允许）。
3. 每次修改前检查 `git status`。
4. 保持可回滚（锚点 commit + 阶段性 commit）。

---

## 2. 执行路线

| Phase | 内容 | 关键产物 | 状态 |
|-------|------|----------|------|
| **Phase 0** | 整理项目，建立回滚锚点，输出迁移规划 | MIGRATION_PLAN.md + 锚点 hash | ✅ 完成 |
| **Phase 1** | 迁移 Next.js 15，保留全部视觉效果 | `app/`、`components/`、`package.json`、设计 token 固化 | ✅ 完成 |
| **Phase 2** | 接入 Supabase：注册/登录/Session/Creature Profile | Supabase client、auth 流程、creature 表 + CRUD | ✅ 完成（commit 见各阶段报告） |
| **Phase 3** | 迁移 Soul Scanner，真实数据保存 + AI 解读 + pgvector | soul_scan 表、AI 路由、向量存储 | ✅ 代码完成（待构建验证 + commit；本会话 shell 受限） |
| **Phase 4** | 接入 Discourse 社区 | Discourse SSO/API、Kennel 频道联动 | 待执行 |
| **Phase 5** | 匹配系统（基于 pgvector 人格向量） | 匹配 API + 推荐 UI | 待执行 |
| **Phase 6** | 部署 Vercel + Supabase 生产环境 | 部署配置、环境变量、CI | 待执行 |

---

## 2.5 Phase 2 实现（Supabase 接入）

**新增依赖**：`@supabase/supabase-js@^2` + `@supabase/ssr@^0.5`（成熟开源方案，不重复造轮子）。

**新增/改动文件**
- `lib/supabase/client.ts`：浏览器端 Supabase 客户端工厂；`isSupabaseConfigured` 守卫——未配置时返回 `null`，保证无凭据也能构建/运行（demo 模式）。
- `lib/supabase/server.ts`：服务端客户端工厂（`@supabase/ssr` `createServerClient` + Next `cookies()`），预留给 Phase 3+ 的 SSR 数据读取。
- `middleware.ts`：刷新 Supabase 会话 cookie；未配置时直接放行，安全无副作用。
- `supabase/migrations/0001_init.sql`：Phase 2 数据库 schema——`profiles`（注册自动建）、`creatures`（用户 Creature Profile）、`dogma_progress`（Phase 3 预留）、`soul_scans`（Phase 3 预留，含 `vector(24)` 人格向量，24 对应 24 个特质维度）。均已启用 RLS，creatures 公开可读、仅主人可写；含 `on_auth_user_created` 触发器自动建 profile。
- `.env.example`：Supabase URL / anon key 模板（复制为 `.env.local` 后填入，`.env.local` 已被 git 忽略）。
- `components/AuthProvider.tsx`（`'use client'`）：全局 auth 上下文——session / user / loading / 模态开合状态 + `signIn` / `signUp` / `signOut`。
- `components/AuthModal.tsx`：登录/注册双 Tab 表单；未配置时显示「配置 Supabase」提示。
- `components/CreatureModal.tsx`：登录用户创建 / 列出自己的 Creature Profile（写入 `creatures` 表）。
- `components/NavBar.tsx`（`'use client'`）：替换原静态 `Nav`，复用相同 markup 与 `id="main-nav"`；根据登录态显示 LOGIN / RELEASE CREATURE + 邮箱 + 登出。
- `components/SiteShell.tsx`：用 `AuthProvider` 包裹；Hero 的 `#hero-register-btn` 死按钮接入 `openAuth()`；渲染 `AuthModal` / `CreatureModal`。
- `app/globals.css`：追加 `.nav-auth*` 样式（沿用 4 色 CSS 变量，零视觉破坏）。

**运行模式（重要）**：本阶段代码在无 Supabase 凭据时进入「demo 模式」——Auth UI 正常渲染但提交会提示先配置 `.env.local`。填入真实凭据后无需改代码即可启用真实注册/登录/会话/Creature Profile。受沙箱限制（所有 Connector disconnected、无 Supabase 项目），本阶段无法做真实登录的端到端验证，需用户在 Supabase 建项目并填 `.env.local` 后自测。

---

## 2.6 Phase 3 实现（Soul Scanner 真实化）

**题库来源（零转录、单一真相）**：`lib/soul-data.ts` 通过 webpack `?raw` 在构建期直接读取 `js/soul-scanner.js` 的源码文本，再用 `extractSoulArrays()` 解析出 `QUESTIONS`（100 题 / 10 章）与 `ARCHETYPES`（12 原型）为带类型的数组。无需手写复制、不依赖运行时 shell，客户端与服务端 API 共用同一份数据。

**新增/改动文件**
- `lib/soul-engine.ts`：纯函数评分引擎（从 `js/soul-scanner.js` 1:1 移植）——`calculateScores` / `getMaxPossible` / `normalizeTrait` / `determineArchetype`（按 high/mid/low 条件匹配 12 原型）/ `getTopTraits` / `generateCreatureId` / `buildSoulCard`；`buildVector()` 输出 24 维归一化人格向量（pgvector 维度）；`cosineSimilarity()` 留待 Phase 5 匹配；`templateInterpretation()` 无 AI key 时的确定性品牌化解读；`extractSoulArrays()` 解析源码。
- `lib/soul-data.ts`：经 `?raw` 加载题库，导出 `QUESTIONS` / `ARCHETYPES`；`global.d.ts` 声明 `*?raw` 模块类型。
- `app/api/soul-scan/route.ts`：POST `/api/soul-scan`——接收 `answers`，服务端计算 soul card + 24 维向量；若配置了 `DEEPSEEK_API_KEY` 或 `OPENAI_API_KEY` 则调用模型生成 `en/cn` 解读，否则回退 `templateInterpretation`；返回 `{ card, vector, interpretation }`。**AI key 仅留服务端，绝不进浏览器。**
- `components/SoulScannerModal.tsx`（`'use client'`）：完整四阶段流程（intro → questions 逐题/进度条/章节/圆点导航 → analyzing 眼睛动画 → result 原型卡 + 特质条 + 神谕解读）。完成后 POST 到 API，结果**优先写入 Supabase `soul_scans`（含 `trait_vector`）**；未配置或已登出则回退 localStorage（DEMO 模式），并在结果页显示保存状态 / 登录持久化按钮。复用 `globals.css` 原有 `.soul-overlay*` 样式，视觉 1:1。
- `components/sections.tsx`：`SoulScanner` 段落按钮 `onClick` 打开弹窗（`onOpenScan` prop）。
- `components/SiteShell.tsx`：新增 `soulOpen` 状态并渲染 `SoulScannerModal`。
- `app/globals.css`：追加 `.soul-opt-*` / `.soul-archetype-label` / `.soul-trait-row` / `.soul-profile-line` / `.soul-reading-*` / `.soul-save-status*` 等 Phase 3 弹窗样式（沿用 4 色变量）。
- `supabase/migrations/0001_init.sql`：`soul_scans.trait_vector` 改为 `vector(24)`（与引擎维度一致）。
- `.env.example`：新增 `DEEPSEEK_API_KEY` / `DEEPSEEK_MODEL` / `OPENAI_API_KEY` / `OPENAI_MODEL`（服务端，留空则走模板解读）。

**运行模式**：无 Supabase / 无 AI key 时仍可完整跑通 100 题流程，结果以 DEMO 模式存 localStorage；配齐后自动持久化与 AI 解读，无需改代码。

---

## 3. Phase 1 迁移策略（小步、每步可运行）

**设计系统保真**：
- `css/style.css` 全量复制为 `app/globals.css`（1:1 视觉一致，零风险）。
- Tailwind v4 `@theme` 暴露同名 token（`--color-blood` 等），后续可用 `bg-blood` 等工具类。
- 字体沿用 Google Fonts `<link>`（与原始渲染一致，避免构建期字体抓取风险）。

**结构迁移（Section → React 组件，复用原 class 名）**：
- `app/layout.tsx`：html/head（字体 link + metadata）+ 引入 globals.css。
- `app/page.tsx`：Server Component，渲染 `<SiteShell/>`。
- `components/SiteShell.tsx`（`'use client'`）：管理 entry→main 状态；初始化 Lenis 平滑滚动；GSAP ScrollTrigger 滚动揭示 `[data-reveal]`；导航进场。
- `components/EntryOverlay.tsx`：ACCESS TERMINAL 进入终端。
- `components/Overlays.tsx`：noise / scanlines / vignette CRT 叠加层。
- `components/sections.tsx`：Hero / WorldView / CreatureFiles / Dogma / SpeciesClasses / ContractMarket / CreativeDNA / SoulScanner(section) / Kennel / ArtifactRoom / Future / Footer（按原 markup 1:1 转 JSX）。
- **Phase 1 暂不实装**的 JS 行为（DOGMA 勾选/进度仪表盘、Soul Scanner 100 题流程、Wasteland 引擎、各按钮 mock 流）保留静态默认态，留待 Phase 2/3 接入真实数据时再实现，确保本阶段"视觉完全迁移 + 可运行"。

**平滑滚动与揭示动画**：Lenis + GSAP ScrollTrigger 在 `SiteShell` 的 `useEffect` 中初始化（Phase 1 交互层）。

---

## 4. 文件映射（原型 → Next.js）

| 原型 | Next.js |
|------|---------|
| `index.html` | `app/page.tsx` + `components/sections.tsx` |
| `css/style.css` | `app/globals.css`（+ Tailwind `@theme`） |
| `js/main.js`（导航/滚动） | `components/SiteShell.tsx`（Lenis + GSAP） |
| `js/wasteland.js`（腐蚀引擎） | 后续 Phase 复用逻辑 |
| `js/soul-scanner.js`（100 题） | Phase 3 迁移为 React 状态机 + API |
| `js/functional.js`（按钮 mock） | Phase 2/3 替换为真实 Supabase 调用 |

---

## 5. 回滚说明

- 锚点：`11b53302a4c391b109a185a4cc2e3684ce7516d3`（master 起点）。
- 若在真实 git 环境：`git branch release/static-prototype 11b5330` 建立分支锚点；`git checkout release/static-prototype` 可随时回到静态原型。
- 每阶段结束的 commit hash 记录于各阶段产出报告。
