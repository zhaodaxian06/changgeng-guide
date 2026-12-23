// @ts-check
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const { themes: prismThemes } = require("prism-react-renderer");

/**
 * 自动识别部署地址，避免手工改 url / baseUrl。
 *
 * 优先级：
 *   1. 环境变量 SITE_URL / BASE_URL（自定义域名或特殊部署时用）
 *   2. static/CNAME 文件（绑了自定义域名时）
 *   3. git remote origin（GitHub 仓库 → GitHub Pages 地址）
 *   4. 兜底：本地预览 http://localhost:3000
 */
function detectGitHubRepo() {
  try {
    const remote = execSync("git config --get remote.origin.url", {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    const m = remote.match(/github\.com[:/]([^/]+)\/([^/]+?)(?:\.git)?$/);
    if (m) return { user: m[1], repo: m[2].replace(/\.git$/, "") };
  } catch (_) {
    /* 还没有配置 remote，忽略 */
  }
  return null;
}

function readCname() {
  try {
    const p = path.join(__dirname, "static", "CNAME");
    if (fs.existsSync(p)) return fs.readFileSync(p, "utf8").trim() || null;
  } catch (_) {
    /* 忽略 */
  }
  return null;
}

const detected = detectGitHubRepo();
const GH_USER = process.env.GH_USER || detected?.user || "";
const GH_REPO = process.env.GH_REPO || detected?.repo || "";
const REPO_URL = GH_USER ? `https://github.com/${GH_USER}/${GH_REPO}` : "";
const HAVE_REPO = Boolean(GH_USER && GH_REPO);

const cname = readCname();
const isUserSite = /\.github\.io$/i.test(GH_REPO);

const url =
  process.env.SITE_URL ||
  (cname ? `https://${cname}` : HAVE_REPO ? `https://${GH_USER}.github.io` : "http://localhost:3000");

const baseUrl =
  process.env.BASE_URL ||
  (cname ? "/" : HAVE_REPO && !isUserSite ? `/${GH_REPO}/` : "/");

/** @type {import('@docusaurus/types').Config} */
module.exports = {
  title: "长庚指南",
  tagline: "清华医学学生的经验索引 · 学生自发维护，非官方",
  favicon: "img/favicon.png",

  url,
  baseUrl,

  // 宽松模式：草稿期允许占位链接，避免每次写作都被构建拦住
  onBrokenLinks: "warn",
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },

  organizationName: GH_USER || "changgeng",
  projectName: GH_REPO || "changgeng-guide",

  i18n: {
    defaultLocale: "zh-Hans",
    locales: ["zh-Hans"],
    localeConfigs: {
      "zh-Hans": { label: "简体中文", direction: "ltr", htmlLang: "zh-Hans" },
    },
  },

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve("./sidebars.js"),
          editUrl: HAVE_REPO ? `${REPO_URL}/edit/main/` : undefined,
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
        },
        blog: false,
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      }),
    ],
  ],

  themes: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
        language: ["zh", "en"],
        indexBlog: false,
        docsRouteBasePath: "/docs",
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 8,
        searchBarShortcutHint: true,
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: "img/social-card.png",
      colorMode: {
        defaultMode: "light",
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: "长庚指南",
        hideOnScroll: true,
        logo: {
          alt: "清华大学临床医学院",
          src: "img/logo.png",
          srcDark: "img/logo-dark.png",
        },
        items: [
          { type: "doc", docId: "intro", position: "left", label: "开始阅读" },
          { to: "/docs/contribute/review", position: "left", label: "投稿与审核" },
          { to: "/docs/contribute/sources", position: "left", label: "来源分级" },
          ...(HAVE_REPO
            ? [{ href: REPO_URL, label: "GitHub", position: "right" }]
            : []),
        ],
      },
      footer: {
        style: "light",
        links: [
          {
            title: "阅读",
            items: [
              { label: "开始阅读", to: "/docs/intro" },
              { label: "七条路线怎么选", to: "/docs/programs/tracks" },
              { label: "临床与轮转", to: "/docs/clinical/rotation" },
            ],
          },
          {
            title: "参与",
            items: [
              { label: "投稿与审核流程", to: "/docs/contribute/review" },
              { label: "来源分级规则", to: "/docs/contribute/sources" },
              { label: "科室条目写作规则", to: "/docs/contribute/ward-entry" },
            ],
          },
          {
            title: "关于",
            items: [
              { label: "定位与边界", to: "/docs/about/position" },
              { label: "隐私与免责", to: "/docs/about/privacy" },
            ],
          },
        ],
        copyright: `本站由学生自发维护，不代表清华大学、医学院或附属医院官方立场。<br/>© ${new Date().getFullYear()} 长庚指南 · Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: false,
        },
      },
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 3,
      },
    }),
};
