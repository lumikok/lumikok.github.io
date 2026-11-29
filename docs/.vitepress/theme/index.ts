import BlogTheme from "@sugarat/theme";
import { inBrowser, useData } from "vitepress";
import { h, watch } from "vue";

import ProjectMeta from "./components/ProjectMeta.vue";
import BlogPublication from "./components/BlogPublication.vue";
import PaperFooter from "./components/PaperFooter.vue";
// @ts-ignore: Could not find a declaration file for module './style.css'.
import "./style.css";
import "katex/dist/katex.min.css";
import "./paper.css";

export default {
  ...BlogTheme,
  Layout: {
    setup() {
      const { frontmatter, page, site } = useData();
      if (inBrowser) {
        watch(page, () => { document.title = site.value.title; }, {
          immediate: true,
          flush: "post",
        });
      }

      const isPaperHome = () => frontmatter.value.pageClass === "paper-home-page";
      return () =>
        h(BlogTheme.Layout, null, {
          "layout-top": () => isPaperHome() ? h("span", { id: "top" }) : null,
          "layout-bottom": () => isPaperHome() ? h(PaperFooter) : null,
          "doc-before": () => [h(ProjectMeta), h(BlogPublication)],
        });
    },
  },
};
