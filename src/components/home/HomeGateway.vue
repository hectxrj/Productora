<script setup lang="ts">
import { RouterLink } from 'vue-router'

const pages: { label: string; text: string; to: string }[] = [
  {
    label: 'Proyectos',
    text: 'Una selección de imágenes, procesos y relatos.',
    to: '/proyectos',
  },
  {
    label: 'Servicios',
    text: 'Dirección, producción, digital y experiencias.',
    to: '/servicios',
  },
  {
    label: 'Método',
    text: 'Una forma de mirar y una forma de hacer.',
    to: '/metodo',
  },
  {
    label: 'Nosotros',
    text: 'El equipo adecuado para cada historia.',
    to: '/nosotros',
  },
]
</script>

<template>
  <section class="gateway container" aria-labelledby="gateway-title">
    <header>
      <p class="eyebrow">The Eye Code / Bilbao</p>
      <h2 id="gateway-title" class="section-title">
        Explora nuestra<br /><em>forma de crear.</em>
      </h2>
    </header>
    <nav class="gateway-links" aria-label="Explorar The Eye Code">
      <RouterLink v-for="page in pages" :key="page.to" :to="page.to">
        <strong>{{ page.label }}</strong>
        <small>{{ page.text }}</small>
        <i aria-hidden="true">↗</i>
      </RouterLink>
    </nav>
    <RouterLink class="contact-link" to="/contacto">
      ¿Tienes un proyecto en mente? <span>Hablemos ↗</span>
    </RouterLink>
  </section>
</template>

<style scoped>
.gateway {
  padding-block: var(--space-section);
}
.gateway header {
  display: grid;
  grid-template-columns: 1fr 2.2fr;
  gap: 2rem;
  margin-bottom: clamp(4rem, 8vw, 7rem);
}
.gateway h2,
.gateway .eyebrow {
  margin-top: 0;
}
.gateway-links {
  display: grid;
}
.gateway-links a {
  display: grid;
  grid-template-columns: 1fr 1.2fr auto;
  gap: 2rem;
  align-items: baseline;
  padding: 1.5rem 0;
  border-top: 1px solid var(--color-espresso);
  text-decoration: none;
}
.gateway-links a:last-child {
  border-bottom: 1px solid var(--color-espresso);
}
.gateway-links small {
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.gateway-links strong {
  font: 400 clamp(1.8rem, 3vw, 3rem) / 1 var(--font-display);
}
.gateway-links small {
  color: var(--color-text-muted);
}
.gateway-links i {
  font-style: normal;
  font-size: 1.2rem;
  transition: transform 0.3s var(--ease-cinematic);
}
.gateway-links a:hover i {
  transform: translate(0.25rem, -0.25rem);
}
.contact-link {
  display: flex;
  justify-content: space-between;
  margin-top: clamp(5rem, 10vw, 9rem);
  padding-top: 1.5rem;
  border-top: 1px solid var(--color-border);
  font: 400 clamp(1.5rem, 3vw, 2.8rem) / 1.1 var(--font-display);
  text-decoration: none;
}
.contact-link span {
  color: var(--color-camel);
}
@media (max-width: 800px) {
  .gateway header,
  .gateway-links a {
    grid-template-columns: 1fr;
  }
  .gateway-links a {
    position: relative;
    gap: 0.35rem;
  }
  .gateway-links i {
    position: absolute;
    top: 1.5rem;
    right: 0;
  }
  .contact-link {
    flex-direction: column;
    gap: 1rem;
  }
}
</style>
