<script setup lang="ts">
</script>

<template>
  <div>
    <a class="skip-link" href="#main">К основному содержимому</a>
    <AppHeader variant="public" />
    <main id="main" tabindex="-1">
      <div class="container">
        <slot />
      </div>
    </main>
    <footer class="footer">
      <div class="container footer__inner">
        <span>WorkFlow © 2026</span>
        <span>Поддержка · Политика</span>
      </div>
    </footer>
  </div>
</template>
