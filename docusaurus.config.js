// @ts-check
const { themes: prismThemes } = require("prism-react-renderer");

/** @type {import('@docusaurus/types').Config} */
module.exports = {
  title: "长庚指南",
  tagline: "清华医学学生的经验索引 · 学生自发维护，非官方",
  favicon: "img/favicon.svg",

  // TODO: 拿到域名后改成正式地址，例如 https://changgeng.example.org
  url: "https://changgeng.example.com",
  baseUrl: "/",

  // 宽松模式：草稿期允许占位链接，避免每次写作都被构建拦住
  onBrokenLinks: "warn",
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },

  organizationName: "changgeng",
  projectName: "changgeng-guide",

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
          // TODO: 建好仓库后替换成你自己的地址
          editUrl: "https://github.com/your-org/changgeng-guide/tree/main/site/",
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
          alt: "长庚指南",
          src: "img/logo.svg",
          srcDark: "img/logo.svg",
        },
        items: [
          { type: "doc", docId: "intro", position: "left", label: "开始阅读" },
          { to: "/docs/about/contribute", position: "left", label: "投稿与审核" },
          { to: "/docs/about/sources", position: "left", label: "来源分级" },
          {
            href: "https://github.com/your-org/changgeng-guide",
            label: "GitHub",
            position: "right",
          },
        ],
      },
      footer: {
        style: "light",
        links: [
          {
            title: "阅读",
            items: [
              { label: "开始阅读", to: "/docs/intro" },
              { label: "科室与轮转", to: "/docs/wards/rules" },
            ],
          },
          {
            title: "参与",
            items: [
              { label: "投稿与审核流程", to: "/docs/about/contribute" },
              { label: "来源分级规则", to: "/docs/about/sources" },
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
