# 长庚指南 · 站点

清华医学相关学生的经验索引。**学生自发维护，非官方。**

> 线上地址：https://zhaodaxian06.github.io/changgeng-guide/
> 仓库：https://github.com/zhaodaxian06/changgeng-guide

技术方案：Docusaurus 3（纯静态）+ Git 工作流 + 免费静态托管。无服务器、无数据库、无用户账号。

---

## 本地运行

需要 Node.js ≥ 20（推荐 24）。包管理器二选一：`pnpm` 或 `npm`。

```bash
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
.                       ← 仓库根目录 = 站点根目录
├─ docs/                     ← 所有内容都在这里
│  ├─ intro.mdx              ← 首页「开始阅读」
│  ├─ 10-七条路线怎么选.mdx    ← 单页，不设分类：七条路线对照 + 年表对齐
│  ├─ 20-报考与入学/          ← 数字前缀决定侧边栏顺序
│  ├─ 30-临床与轮转/
│  ├─ 40-科研与课题/
│  ├─ 50-医院与公寓之间/
│  ├─ 60-参与共建/
│  └─ 90-关于本站/
├─ src/components/           ← 来源徽章、核实条、免责声明、适用性条等
├─ src/css/custom.css        ← 主题与排版
├─ static/img/               ← logo、favicon
├─ static/docs/              ← 旧链接的静态跳转页（改 slug 后保留）
├─ docusaurus.config.js      ← 站点配置（标题、导航、搜索）
└─ sidebars.js               ← 自动生成，不用手改
```

**新增栏目**：在 `docs/` 建一个 `NN-栏目名/` 文件夹，放一个 `_category_.json`（复制现有的改 label 与 slug），再放 `.mdx` 文件即可，侧边栏自动出现。

**适用性条**（论文式内容都要写）：在 `VerifyBar` 之前加

```mdx
import AppliesTo from "@site/src/components/AppliesTo";

<AppliesTo who="专硕 · 八年制 · 4+4 · 专博" not="学硕 · 学博 · 医工交叉"
           clinical="全程 / 阶段" years="第 3–4 年" />
```

`who` / `not` / `clinical` / `years` 都可省略；谁都不传就不渲染。每篇 frontmatter 的 `tags` 写身份标签（`专硕` `八年制` `4+4` `专博` `医工交叉` `学硕-学博`），站点会自动生成 `/docs/tags/<标签>` 聚合页。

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

正文开头固定放两个组件（有"适用性条"的放在它们之前）：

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

## 文字风格（写之前看一眼）

参考 THU Wiki 这类成熟 wiki 和游戏攻略的写法，写给同学照着办：

1. **动词开头，直接给步骤。** "带上校园卡，去 XX 楼 B104"，不写"需要前往相关地点办理"。
2. **小节标题写要办的事。** "怎么换科""什么时候联系导师"，不用"这件事是什么""核心要点"。
3. **能列清单就不写段落。** 一段只说一件事。
4. **给具体信息**：地点、时间、电话、链接、系统名、材料份数、找谁。
5. **不写原因和机制。** 不解释网站怎么搭的、规则为什么这么定、运维怎么做；只写规则本身和禁止事项。
6. **不确定就标〔待核实〕**，不写"通常""可能""一般来说"这类模糊话。
7. **少用修辞。** 不用"不是……而是……""本质上""这一步的代价是"。
8. 结尾固定"来源"，写明等级、依据、核实人、日期、是否可能过期。

## 配图

图片放 `static/img/...`，正文用 `Figure` 组件，图注里写图源：

```mdx
import Figure from "@site/src/components/Figure";

<Figure
  src="/img/changgeng/dorm-bed.webp"
  alt="长庚博士后公寓宿舍"
  caption="长庚博士后公寓宿舍（图源：《长庚指南攻略 1.0》）"
/>
```

含患者信息、个人联系方式或内部系统截图的图不要放到公开站。

## 部署：GitHub Pages（不需要 Vercel）

仓库里已带好 `.github/workflows/deploy.yml`，推上 GitHub 就自动构建发布。

> 工作流用 **npm** 安装与构建（`npm install --legacy-peer-deps` + `npm run build`）。
> 本地仍可用 pnpm；两者通过 package.json 里的 `overrides` 各自固定 webpack 5.101.3，
> 因为 webpack 5.113 与 Docusaurus 依赖的 webpackbar 不兼容。

**部署地址、baseUrl、编辑链接、导航栏 GitHub 图标全部自动识别**，不用手改配置：

1. 读取 `git remote origin` 得到 `用户名/仓库名`
2. 拼出 `https://<用户名>.github.io/<仓库名>/`
3. 若仓库名是 `<用户名>.github.io`，则自动用根路径
4. 若存在 `static/CNAME`（自定义域名），自动以它为站点地址
5. 也可用环境变量 `SITE_URL` / `BASE_URL` 强制覆盖

完整操作步骤见仓库根目录的《部署到GitHub_手把手.md》。

## 本地预览与自动识别的关系

没有 remote 时站点按 `http://localhost:3000`、`baseUrl: /` 构建，`pnpm start` 正常。
加了 remote 后本地构建会自动带上 `/仓库名/` 前缀——这是正确的，因为线上就在子路径下。

> 想让本地始终按根路径预览：`SITE_URL=http://localhost:3000 BASE_URL=/ pnpm start`

## 内容红线（改代码前先读）

1. 私密内容**永不进入 Git 仓库**，一旦提交即等于公开。
2. 不转载内部文件原文与截图，只写"存在什么、向谁索取"。
3. 公开区不写对具体个人的评价。
4. 患者信息一律不收。

详见站内「关于本站 → 隐私与免责」。
