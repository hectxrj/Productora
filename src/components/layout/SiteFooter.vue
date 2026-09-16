<template>
  <footer class="site-footer container">
    <span class="footer-brand">THE EYE CODE</span><span>Productora audiovisual</span
    ><a href="#inicio">Volver arriba ↑</a>
  </footer>
</template>
<style scoped>
.site-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 2rem;
  width: 100%;
  max-width: none;
  padding-inline: var(--space-gutter);
  background: var(--color-charcoal);
  font-size: 0.65rem;
  color: #d9cbbb;
}
.footer-brand {
  font-family: var(--font-display);
  font-size: 1.3rem;
  color: var(--color-background);
}
.site-footer a {
  text-decoration: none;
}
@media (max-width: 600px) {
  .site-footer {
    flex-wrap: wrap;
  }
  .footer-brand {
    width: 100%;
  }
}
</style>
