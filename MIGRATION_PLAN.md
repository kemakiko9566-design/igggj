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
| **Phase 0** | 整理项目，建立回滚锚点，输出迁移规划 | MIGRATION_PLAN.md + 锚点 hash | ✅ 进行中 |
| **Phase 1** | 迁移 Next.js 15，保留全部视觉效果 | `app/`、`components/`、`package.json`、设计 token 固化 | ⏳ 本次执行 |
| **Phase 2** | 接入 Supabase：注册/登录/Session/Creature Profile | Supabase client、auth 流程、creature 表 + CRUD | 待执行 |
| **Phase 3** | 迁移 Soul Scanner，真实数据保存 + AI 解读 + pgvector | soul_scan 表、AI 路由、向量存储 | 待执行 |
| **Phase 4** | 接入 Discourse 社区 | Discourse SSO/API、Kennel 频道联动 | 待执行 |
| **Phase 5** | 匹配系统（基于 pgvector 人格向量） | 匹配 API + 推荐 UI | 待执行 |
| **Phase 6** | 部署 Vercel + Supabase 生产环境 | 部署配置、环境变量、CI | 待执行 |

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
