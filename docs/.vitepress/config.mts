import { defineConfig } from "vitepress";
import katex from "katex";

import {
  generateSidebar,
  sidebarWatcherPlugin,
} from "../../scripts/generateSidebar.js";
import { generateContentIndexes } from "../../scripts/generateContentIndexes.js";
import path from "node:path";
import { fileURLToPath } from "node:url";
// 导入主题的配置
import { blogTheme } from "./blog-theme";

const indexedContent = generateContentIndexes();
const generatedSidebar = generateSidebar();
const siteTitle = "lumikok";

// 导入评论系统

// 如果使用 GitHub/Gitee Pages 等公共平台部署
// 通常需要修改 base 路径，通常为“/仓库名/”
// 如果项目名已经为 name.github.io 域名，则不需要修改！
// const base = process.env.GITHUB_ACTIONS === 'true'
//   ? '/vitepress-blog-sugar-template/'
//   : '/'

export default defineConfig({
  // 继承博客主题(@sugarat/theme)
  extends: blogTheme,
  // base,
  lang: "zh-CN",
  title: siteTitle,
  description: "lumikok 的知识、项目、思考与成长记录",
  cleanUrls: true,
  markdown: {
    config(md) {
      md.inline.ruler.after("escape", "inline_math", (state, silent) => {
        if (state.src.charCodeAt(state.pos) !== 0x24) return false;
        const match = /^\$(?!\s|\$)((?:\\.|[^\\$\n])+?)(?<!\s)\$(?![\d$])/.exec(
          state.src.slice(state.pos, state.posMax),
        );
        if (!match) return false;

        if (!silent) {
          state.push("html_inline", "", 0).content = katex.renderToString(match[1], {
            throwOnError: false,
          });
        }
        state.pos += match[0].length;
        return true;
      });
    },
  },
  // Inbox 保存未分类、未成文的本地草稿，不生成公开页面。
  srcExclude: ["contents/Inbox/**", "contents/inbox/**"],
  transformPageData(pageData) {
    const relativePath = pageData.relativePath.replace(/\\/g, "/");
    const isEssay =
      /^contents\/essays\/(tech|thoughts|reading)\/(?!index\.md$).+\.md$/.test(
        relativePath,
      );

    // 只有真正的文章展示作者、阅读时间、赞赏与评论。
    if (isEssay) {
      const root = fileURLToPath(new URL("../../", import.meta.url));
      pageData.frontmatter.publication = indexedContent.essays.find(
        (essay) => essay.filePath === path.join(root, "docs", relativePath),
      )?.publication;
      // 日期由统一组件显示，避免主题把纯日期补成午夜。
      pageData.frontmatter.date = false;
    }
    if (!isEssay) {
      Object.assign(pageData.frontmatter, {
        author: false,
        date: false,
        readingTime: false,
        buttonAfterArticle: false,
        comment: false,
      });
    }
  },
  // esbuild requires a mapped drive in the restricted Codex worktree. The
  // dedicated prebuild checker still validates every local Markdown link.
  ...(process.env.VITEPRESS_MAPPED_DRIVE === "true"
    ? { ignoreDeadLinks: true, buildConcurrency: 1 }
    : {}),
  vite: {
    ...(process.env.VITEPRESS_MAPPED_DRIVE === "true"
      ? { resolve: { preserveSymlinks: true } }
      : {}),
    plugins: [sidebarWatcherPlugin()],
  },
  lastUpdated: true,
  transformHtml(html) {
    // Keep the browser tab name fixed without changing page titles used by the site.
    return html.replace(/<title>[^<]*<\/title>/, `<title>${siteTitle}</title>`);
  },
  // 详见：https://vitepress.dev/zh/reference/site-config#head
  head: [
    ["link", { rel: "stylesheet", href: "/custom.css" }],
    [
      "meta",
      {
        "http-equiv": "Content-Security-Policy",
        content:
          "script-src 'self' 'unsafe-eval' 'unsafe-inline';",
      },
    ],

    ["link", { rel: "icon", type: "image/png", sizes: "64x64", href: "/lumikok-icon.png" }],
  ],

  themeConfig: {
    sidebar: generatedSidebar,

    // 本地搜索
    search: {
      provider: "local",
    },

    // 展示 2,3 级标题在目录中
    outline: {
      level: [2, 3],
      label: "目录",
    },
    // 默认文案修改
    returnToTopLabel: "回到顶部",
    sidebarMenuLabel: "相关文章",
    lastUpdatedText: "上次更新于",
    lastUpdated: {
      formatOptions: {
        timeZone: "Asia/Shanghai",
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hourCycle: "h23",
      },
    },

    siteTitle: `<span class="paper-signature">${siteTitle}<span aria-hidden="true">.</span></span>`,

    // editLink: {
    //   pattern:
    //     'https://github.com/ATQQ/sugar-blog/tree/master/packages/blogpress/:path',
    //   text: '去 GitHub 上编辑内容'
    // },
    nav: [
      { text: "首页", link: "/" },
      { text: "文章", link: "/contents/essays/" },
      { text: "笔记", link: "/contents/notes/" },
      { text: "项目", link: "/contents/projects/" },
      { text: "竞赛", link: "/contents/competitions/" },
      { text: "关于", link: "/about/" },
    ],
    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/lumikok",
        ariaLabel: "GitHub",
      },
    ],
  },
});
