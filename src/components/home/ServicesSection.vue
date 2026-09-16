<script setup lang="ts">
const services = [
  {
    number: '01',
    title: 'Dirección creativa',
    detail: 'Identidad audiovisual',
    text: 'Encontrar lo que te hace diferente y convertirlo en una dirección propia.',
  },
  {
    number: '02',
    title: 'Producción',
    detail: 'Preproducción · Rodaje · Posproducción',
    text: 'De la primera idea a la última imagen. Cuidamos cada parte de la historia.',
  },
  {
    number: '03',
    title: 'Digital',
    detail: 'Desarrollo web · Redes sociales',
    text: 'Una identidad coherente, también en cada experiencia digital.',
  },
  {
    number: '04',
    title: 'Experiencias',
    detail: 'Eventos · Experiencias de marca',
    text: 'Llevamos tu universo de marca más allá de la pantalla.',
  },
]
</script>

<template>
  <section
    id="servicios"
    class="home-section editorial-section container"
    aria-labelledby="services-title"
  >
    <div class="section-intro">
      <p class="eyebrow">02 / Capabilities</p>
      <h2 id="services-title" class="section-title">
        Encontrar la diferencia.<br /><em>Antes de crear.</em>
      </h2>
      <p class="intro-copy">
        Partimos de aquello que hace diferente a cada cliente y construimos desde ahí una identidad
        visual y digital coherente.
      </p>
    </div>
    <div class="services">
      <article v-for="service in services" :key="service.number">
        <span class="service-number">{{ service.number }}</span>
        <h3 class="section-subtitle">{{ service.title }}</h3>
        <p class="service-detail">{{ service.detail }}</p>
        <p>{{ service.text }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.section-intro {
  position: relative;
}
.intro-copy {
  max-width: 27rem;
  margin: 2rem 0 3.5rem;
  color: var(--color-text-muted);
  font-size: 0.95rem;
}
.editorial-section {
  padding-block: clamp(7rem, 12vw, 12rem);
}
.services {
  display: grid;
  grid-template-columns: 1fr;
}
.services article {
  display: grid;
  grid-template-columns: 0.45fr 1.4fr 1.3fr 1fr;
  gap: 2rem;
  align-items: baseline;
  padding-block: 1.8rem;
  border-top: 1px solid var(--color-espresso);
}
.services article:last-child {
  border-bottom: 1px solid var(--color-espresso);
}
.service-number {
  font-family: var(--font-display);
  font-size: 1.2rem;
  color: var(--color-camel);
}
.services p {
  font-size: 0.83rem;
  color: var(--color-text-muted);
  max-width: 21rem;
}
.services .service-detail {
  font-size: 0.65rem;
  color: var(--color-espresso);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}
@media (min-width: 1100px) {
  .intro-copy {
    position: absolute;
    right: 0;
    bottom: 0;
    max-width: 25rem;
  }
  .services {
    margin-top: 5rem;
  }
}
@media (max-width: 800px) {
  .services article {
    grid-template-columns: 3rem 1fr;
    gap: 0.25rem 1rem;
  }
  .services article > p {
    grid-column: 2;
    margin-block: 0.25rem;
  }
  .services p {
    max-width: none;
  }
}
</style>
