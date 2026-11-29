<script setup lang="ts">
import { useData } from "vitepress";
import type { DefaultTheme } from "vitepress/theme";
import { computed } from "vue";

const { site, theme } = useData<DefaultTheme.Config>();
const github = computed(() => theme.value.socialLinks?.find(({ icon }) => icon === "github"));
</script>

<template>
  <footer class="paper-footer">
    <div class="paper-footer__inner">
      <a class="paper-signature" href="#top">{{ site.title }}<span aria-hidden="true">.</span></a>
      <div class="paper-footer__actions">
        <a
          v-if="github"
          class="paper-footer__github"
          :href="github.link"
          :aria-label="github.ariaLabel || 'GitHub'"
          target="_blank"
          rel="noopener"
        >
          <span class="vpi-social-github" aria-hidden="true"></span>
        </a>
        <a class="paper-footer__top" href="#top">回到顶部</a>
      </div>
    </div>
  </footer>
</template>
