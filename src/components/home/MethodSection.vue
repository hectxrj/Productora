<script setup lang="ts">
const method = [
  ['T', 'Te escuchamos.', 'Para descubrir qué te hace diferente.'],
  ['E', 'Entendemos tu visión.', 'Para convertir esa diferencia en una dirección clara.'],
  [
    'C',
    'Creamos tu mejor versión.',
    'Y la trasladamos a imagen, vídeo, web y cada punto de contacto.',
  ],
]
</script>

<template>
  <section id="metodo" class="home-section method-section" aria-labelledby="method-title">
    <div class="container">
      <p class="eyebrow">03 / Método TEC</p>
      <h2 id="method-title" class="section-title">
        Una forma de mirar.<br /><em>Una forma de hacer.</em>
      </h2>
      <div class="method-grid">
        <article v-for="[letter, title, text] in method" :key="letter">
          <span class="method-letter" aria-hidden="true">{{ letter }}</span>
          <h3 class="section-subtitle">{{ title }}</h3>
          <p>{{ text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.method-grid p {
  font-size: 0.83rem;
  color: var(--color-text-muted);
  max-width: 21rem;
}
.method-section {
  background: var(--color-camel);
  color: var(--color-charcoal);
}
.method-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
  margin-top: 4rem;
}
.method-letter {
  font-family: var(--font-display);
  font-size: 7rem;
  line-height: 1;
  color: var(--color-charcoal);
  opacity: 0.28;
}
.method-grid article {
  border-top: 1px solid #33261f88;
  padding-top: 2rem;
}
@media (max-width: 800px) {
  .method-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  .method-grid article {
    display: grid;
    grid-template-columns: 4rem 1fr;
    gap: 0 1rem;
  }
  .method-letter {
    grid-row: span 2;
    font-size: 4.5rem;
  }
  .method-grid h3 {
    margin: 0;
  }
  .method-grid p {
    margin: 0.5rem 0;
  }
}
</style>
