<template>
  <section id="nosotros" class="home-section about-section container" aria-labelledby="about-title">
    <p class="eyebrow">04 / Nosotros</p>
    <div>
      <h2 id="about-title" class="section-title">
        Una mirada propia.<br /><em>Un equipo para cada historia.</em>
      </h2>
      <p>Saioa Martín, fundadora y dirección creativa de The Eye Code.</p>
      <p>
        Cada proyecto reúne al equipo y los colaboradores adecuados según lo que necesita. Una
        dirección compartida, de principio a fin.
      </p>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  border-top: 1px solid var(--color-border);
  display: grid;
  grid-template-columns: 1fr 2.2fr;
  gap: 2rem;
}
.about-section .section-title {
  font-size: clamp(3.3rem, 7vw, 7.5rem);
}
.about-section h2 {
  margin-top: 0;
}
.about-section div > p {
  max-width: 36rem;
  color: var(--color-text-muted);
  font-size: 0.95rem;
}
@media (max-width: 800px) {
  .about-section {
    grid-template-columns: 1fr;
  }
}
</style>
