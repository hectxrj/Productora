<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer class="site-footer">
    <div class="footer-identity">
      <span class="footer-brand">THE EYE CODE</span>
      <span>Productora audiovisual · Bilbao</span>
    </div>
    <nav class="footer-legal" aria-label="Información legal">
      <RouterLink to="/aviso-legal">Aviso legal</RouterLink>
      <RouterLink to="/politica-privacidad">Privacidad</RouterLink>
      <RouterLink to="/politica-cookies">Cookies</RouterLink>
    </nav>
    <RouterLink class="footer-home" to="/">Inicio ↑</RouterLink>
  </footer>
</template>
<style scoped>
.site-footer {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 2rem;
  padding-block: 2rem;
  width: 100%;
  max-width: none;
  padding-inline: var(--space-gutter);
  background: var(--color-charcoal);
  font-size: 0.65rem;
  color: var(--color-beige);
}
.footer-identity {
  display: flex;
  align-items: baseline;
  gap: 1.2rem;
}
.footer-brand {
  font-family: var(--font-display);
  font-size: 1.3rem;
  color: var(--color-background);
}
.site-footer a {
  text-decoration: none;
}
@media (hover: hover) and (pointer: fine) {
  .site-footer a:hover {
    text-decoration: underline;
  }
}
.footer-legal {
  display: flex;
  gap: 1.2rem;
}
.footer-home {
  justify-self: end;
}
@media (max-width: 600px) {
  .site-footer {
    grid-template-columns: 1fr auto;
  }
  .footer-identity {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.35rem;
  }
  .footer-legal {
    grid-column: 1 / -1;
    grid-row: 2;
    flex-wrap: wrap;
  }
  .footer-home {
    grid-column: 2;
    grid-row: 1;
  }
}
</style>
