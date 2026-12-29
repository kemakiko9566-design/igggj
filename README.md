# LOVE DOG INTERNATIONAL

> 地下生物管理系统 · 全球地下人才网络
>
> LD-OS v7.92 // EST. 1999 // CREATURE DATABASE ONLINE

---

## 这是什么

**LOVE DOG INTERNATIONAL** 是一个高概念 UX 作品集网站。它把自己包装成一个"地下组织控制终端"——你访问的不是网页，而是一台运行了几十年的地下数据库系统。

表面是反乌托邦招聘平台，底层是亚文化人才市场。用户以"GUEST"身份进入终端，浏览 48,291 条生物档案，完成灵魂扫描后可以注册为"生物"（Creature），接受合约任务，浏览文化档案。

核心设计哲学：**高级设计往往是限制。** 整个网站只用四种颜色，不是缺元素，而是收敛。

---

## 在线访问

- 线上预览：暂未确认部署地址。
- [仓库地址](https://github.com/kemakiko9566-design/igggj)

### 一键部署

这是纯静态网站（无构建步骤），可以直接部署到任意静态托管平台：

| 平台 | 方法 |
|---|---|
| GitHub Pages | 推送仓库 → Settings → Pages → Source: main → 保存 |
| Vercel | `vercel --prod`（或导入仓库自动部署） |
| Netlify | 拖拽整个文件夹到 Netlify Drop |
| Cloudflare Pages | 连接仓库 → 构建命令留空 → 输出目录 `.` |

无需 `npm install`，无需构建。

---

## 本地运行

```bash
# 方式一：Python
cd igggj
python -m http.server 9529

# 方式二：Node
npx serve -p 9529

# 浏览器打开
# http://127.0.0.1:9529
```

---

## 技术栈

| 类别 | 技术 | 说明 |
|---|---|---|
| 框架 | 无 | 纯 HTML / CSS / JS，零构建步骤 |
| 动画 | GSAP 3.12.5（CDN） | 入场动画、滚动动画 |
| 平滑滚动 | Lenis 1.0.42（CDN） | 惯性滚动 |
| 字体 | Google Fonts | Cinzel / Bebas Neue / Inter / JetBrains Mono |
| 数据存储 | localStorage | 合约接受状态、生物注册信息、灵魂扫描结果 |

**为什么不用框架？** 这个网站是作品集，不是 SaaS。纯静态 = 零依赖、零构建、秒开、随便托管。

---

## 设计系统

### 四色体系（严格配额制）

| 颜色 | 色值 | 配额 | 用途 |
|---|---|---|---|
| ■ 黑 | `#050505` | 70% | 背景 |
| ■ 血红 | `#B11226` | 8% | 品牌标识、logo、警告、按钮 |
| ■ 骨白 | `#F2F2F0` | 20% | 文本与主要信息 |
| ■ 毒绿 | `#39FF14` | 2% | 仅系统状态（ONLINE）和数据异常 |

**禁用色**：紫、蓝、黄、橙、彩虹渐变。违者死刑。

### 字体层级

```
Cinzel          → 哥特衬线标题（logo、大标题）
Bebas Neue      → 工业标签（按钮、导航、状态标签）
Inter           → 正文
JetBrains Mono  → 数据/终端文本（ID、坐标、系统消息）
```

### 视觉风格

**Gothic Underground Terminal**（哥特地下终端）

不是 Fallout 避难所，不是赛博朋克，不是像素游戏。它是一台地下组织的终端，运行了几十年，信号不稳定，数据有 37% 损坏率。

视觉原则：90% 稳定界面 + 10% 数字腐化（故障文字、数据幽灵、扫描线）。

---

## 页面结构（13 个区块）

```
01  入场终端      →  ACCESS TERMINAL（系统启动动画 → 进入主站）
02  系统状态面板  →  Hero（48,291 条记录 / 系统在线 / 三个入口按钮）
03  世界观        →  系统日志叙事 + 地下宣言档案
04  DOGMA 100     →  文化档案系统（文件标签页 + 记录行）
05  生物档案      →  4 个 Creature 卡片（点击 OBSERVE 查看详情）
06  物种分类      →  5 个职业原型（点击查看分类档案）
07  合约市场      →  3 个任务列表（点击 ACCEPT CONTRACT 接受）
08  创意 DNA      →  SPECIAL 属性条 + DNA 螺旋可视化
09  灵魂扫描器    →  100 题人格测试 → 生成灵魂卡片
10  聚居地        →  4 个社区频道节点
11  圣物室        →  档案展示柜
12  未来          →  Love Dog City 三阶段路线图
13  底栏          →  系统状态栏 + LD-OS 版本号
```

---

## 功能流程

所有按钮均已接线，零失效按钮。完整用户流程：

```
进入终端
  │
  ├─→ OPEN DATABASE → 浏览 4 个生物档案（OBSERVE 查看详情）
  │
  ├─→ VIEW MISSIONS → 浏览 3 个合约任务（ACCEPT CONTRACT → 本地存储）
  │
  ├─→ REGISTER → 注册为生物
  │     │
  │     ├─ 未完成灵魂扫描 → 提示先去扫描
  │     ├─ 完成扫描 → 生成生物 ID + 注册确认
  │     └─ 注册成功 → 导航栏显示你的 ID
  │
  ├─→ SOUL SCANNER → 100 题测试 → 生成灵魂卡片
  │
  ├─→ DOGMA 100 → 勾选文化条目 + 文化 DNA 分析
  │
  ├─→ 物种/聚居地/圣物室 → 点击交互（部分显示 COMING SOON）
  │
  └─→ 页脚社交链接 → COMING SOON
```

### 数据持久化

以下数据存储在浏览器 `localStorage`：

| 键名 | 内容 |
|---|---|
| `lovedog_soul_card` | 灵魂扫描结果（性格类型、数值） |
| `lovedog_contracts` | 已接受的合约记录 |
| `lovedog_creature_registered` | 已注册的生物档案（ID、名字、物种） |
| `lovedog_dogma_checked` | DOGMA 100 勾选状态 |

清除浏览器数据 = 重置所有进度。

---

## 项目结构

```
love-dog-international/
├── index.html              # 主页面（13 个区块）
├── css/
│   └── style.css           # 全局样式 + 设计令牌 + 组件
├── js/
│   ├── main.js             # 入场动画、导航、滚动、彩蛋
│   ├── functional.js       # 功能模块（模态框、合约、注册、所有按钮）
│   ├── soul-scanner.js     # 灵魂扫描器（100 题测试 + 结果生成）
│   └── wasteland.js        # 数字腐化效果（故障文字、数据幽灵、扫描线）
├── PROJECT_STATUS_REPORT.md # 代码审计报告
└── README.md               # 你正在看的这个
```

---

## 彩蛋

在网站加载后，键盘输入以下文字触发隐藏内容：

| 输入 | 效果 |
|---|---|
| `DOG` | "GOOD DOG" 血红闪光 |
| `WHO LET THE DOGS IN` | 隐藏消息 |
| `DOGMA1999` | 档案故障效果 |

---

## 界面用语对照

这个网站刻意不使用常规互联网术语：

| 常规 | 本站 | 常规 | 本站 |
|---|---|---|---|
| 上传 | 献祭圣物 | 个人主页 | 生物档案 |
| 点赞 | 血液接受 | 论坛 | 聚居地 |
| 关注 | 观察 | 招聘 | 合约市场 |
| 提交 | 释放生物 | 性格测试 | 灵魂扫描器 |
| 文化入门 | DOGMA 100 | 注册 | 注册为生物 |

---

## 版本历史

| 版本 | 描述 | 标签 |
|---|---|---|
| v1 | 哥特赛博朋克（初始构建） | — |
| v2 | 数字废土（像素风格） | `ui-redesign-backup` |
| v3 | 暗色编辑设计 | `pre-vault-redesign` |
| v4 | 避难所终端（Fallout 风格） | `pre-convergence` |
| v5 | **哥特地下终端（当前版本）** | `functional-repair-start` |
| v5+ | 功能闭环完成 | `functional-complete` |

### 回滚命令

```bash
# 回到功能修复前（纯视觉版）
git checkout functional-repair-start

# 回到避难所终端版本
git checkout pre-convergence

# 回到编辑设计版本
git checkout pre-vault-redesign

# 回到像素废土版本
git checkout ui-redesign-backup
```

---

## 已知限制

- **无后端**：所有数据存储在 localStorage，换浏览器/清缓存会丢失
- **COMING SOON 模块**：圣物上传、聚居地频道、社交链接暂未实现真实功能，点击显示 COMING SOON
- **移动端**：部分终端风格在移动端会简化，桌面端体验最佳
- **CDN 依赖**：GSAP 和 Lenis 通过 CDN 加载，需要网络连接

---

## 开发节奏建议

本项目的开发经历了清晰的阶段分离，推荐保持这种节奏：

```
视觉探索 → Git 节点 → 功能补全 → 测试 → Git 节点 → 视觉微调 → 测试
```

不要同时做"世界观 + UI + 功能 + 架构"，会导致生成幻觉。分阶段，每阶段一个 Git 节点。

---

## 许可

这是一个概念作品集项目。世界观、文案、视觉设计为原创。

---

> LD-OS v7.92 // SECTOR 7G // SIGNAL: UNSTABLE
> 你以 GUEST 身份进入。数据库在线。48,291 条记录。
> 欢迎来到地下。
