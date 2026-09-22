<template>
  <section class="home-section manifesto container" aria-label="Nuestro manifiesto">
    <p class="eyebrow" data-text-reveal>Lo que nos mueve</p>
    <p data-text-reveal style="--reveal-delay: 140ms">
      Una idea se convierte en <em>imagen.</em><br />Una imagen, en <em>emoción.</em><br />Una
      emoción, en <em>recuerdo.</em>
    </p>
  </section>
</template>

<style scoped>
.manifesto {
  text-align: center;
  width: 100%;
  max-width: none;
  padding-inline: var(--space-gutter);
  background: var(--color-charcoal);
  color: var(--color-background);
}
.manifesto > p:last-child {
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 6vw, 6.5rem);
  line-height: 1.12;
}
.manifesto em {
  color: var(--color-camel);
}
</style>
