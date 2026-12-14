# 长庚指南 · 站点

清华医学相关学生的经验索引。**学生自发维护，非官方。**

技术方案：Docusaurus 3（纯静态）+ Git 工作流 + 免费静态托管。无服务器、无数据库、无用户账号。

---

## 本地运行

需要 Node.js ≥ 20（推荐 24）。包管理器二选一：`pnpm` 或 `npm`。

```bash
cd site
pnpm install        # 或 npm install
pnpm start          # 打开 http://localhost:3000
```

构建与预览生产版本：

```bash
pnpm build
pnpm serve
```

## 目录结构

```
site/
├─ docs/                     ← 所有内容都在这里
│  ├─ intro.mdx              ← 首页「开始阅读」
│  ├─ 10-报考与入学/          ← 数字前缀决定侧边栏顺序
│  ├─ 20-临床阶段/
│  ├─ 30-医工交叉/
│  ├─ 40-科室与轮转/
│  ├─ 50-校园与生活/
│  └─ 90-关于本站/
├─ src/components/           ← 来源徽章、核实条、免责声明等
├─ src/css/custom.css        ← 主题与排版
├─ static/img/               ← logo、favicon
├─ docusaurus.config.js      ← 站点配置（标题、导航、搜索）
└─ sidebars.js               ← 自动生成，不用手改
```

**新增栏目**：在 `docs/` 建一个 `NN-栏目名/` 文件夹，放一个 `_category_.json`（复制现有的改 label 与 slug），再放 `.mdx` 文件即可，侧边栏自动出现。

## 文档写作约定

每个条目文件顶部：

```yaml
---
title: 条目标题
slug: /栏目/英文短名        # URL 用英文，避免中文路径编码问题
sidebar_position: 1
description: 一句话摘要，会显示在搜索引擎结果里
---
```

正文开头固定放两个组件：

```mdx
import VerifyBar from "@site/src/components/VerifyBar";
import Disclaimer from "@site/src/components/Disclaimer";

<VerifyBar level="official" verifiedAt="2026-01-05" verifiedBy="研会生活权益部"
           reviewDue="2026-07-05" status="beta" />

<Disclaimer />
```

- `level`：`official` | `multi` | `single`（对应三级来源）
- `status`：`draft`（草稿待审）| `beta`（试运行公开征错）| `live`（已核实上线）

规则细节见站内「关于本站 → 来源分级」。

## 部署（两条都免费）

### 方案 A：Vercel（最快）

1. 把整个仓库推到 GitHub
2. Vercel → New Project → 导入仓库
3. **Root Directory 填 `site`**，Framework 选 Docusaurus
4. Deploy

每次 push 到 `main` 自动重新部署。

### 方案 B：Cloudflare Pages（国内访问更稳）

1. Cloudflare Pages → Connect to Git
2. Build command：`pnpm build`
3. Build output directory：`build`
4. Root directory：`site`

> 国内访问 Vercel 偶有波动，微信内打开也可能被提示。若确定面向校内用户，优先 Cloudflare Pages 或国内服务器 + 备案域名。

## 上线前要改的三处

| 位置 | 现在 | 改成 |
| --- | --- | --- |
| `docusaurus.config.js` → `url` | `https://changgeng.example.com` | 你的正式域名 |
| `docusaurus.config.js` → `editUrl` | `github.com/your-org/...` | 真实仓库地址 |
| `docusaurus.config.js` → navbar GitHub | `your-org/changgeng-guide` | 真实仓库地址 |

## 内容红线（改代码前先读）

1. 私密内容**永不进入 Git 仓库**，一旦提交即等于公开。
2. 不转载内部文件原文与截图，只写"存在什么、向谁索取"。
3. 公开区不写对具体个人的评价。
4. 患者信息一律不收。

详见站内「关于本站 → 隐私与免责」。
