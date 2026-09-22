<script setup lang="ts">
import { legalConfig } from '@/config/legal'

defineProps<{
  label: string
  title: string
  intro: string
}>()
</script>

<template>
  <article class="legal-document">
    <header class="legal-hero">
      <p class="eyebrow">{{ label }}</p>
      <h1>{{ title }}</h1>
      <p>{{ intro }}</p>
    </header>

    <aside class="legal-pending" role="note">
      <strong>Documento pendiente de completar</strong>
      <p>
        Antes de publicar la web deben incorporarse los datos fiscales y de contacto del titular.
      </p>
    </aside>

    <div class="legal-body">
      <slot />
    </div>

    <footer class="legal-updated">Última actualización: {{ legalConfig.updatedAt }}.</footer>
  </article>
</template>

<style scoped>
.legal-document {
  width: min(calc(100% - var(--space-gutter) * 2), 68rem);
  margin-inline: auto;
  padding: clamp(10rem, 15vw, 13rem) 0 clamp(6rem, 10vw, 10rem);
}
.legal-hero {
  display: grid;
  grid-template-columns: 0.5fr 2fr;
  gap: 1.5rem 3rem;
  padding-bottom: clamp(3rem, 6vw, 5rem);
  border-bottom: 1px solid var(--color-border);
}
.legal-hero h1 {
  grid-column: 2;
  margin: 0;
  font: 400 clamp(3.5rem, 7vw, 7rem) / 0.9 var(--font-display);
  letter-spacing: -0.045em;
}
.legal-hero > p:last-child {
  grid-column: 2;
  max-width: 42rem;
  margin: 0;
  color: var(--color-text-muted);
}
.legal-pending {
  margin: 2.5rem 0 0;
  padding: 1.25rem 1.5rem;
  border-left: 3px solid var(--color-camel);
  background: var(--color-ivory);
}
.legal-pending strong {
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.legal-pending p {
  margin: 0.35rem 0 0;
  color: var(--color-text-muted);
  font-size: 0.78rem;
}
.legal-body {
  display: grid;
  gap: 0;
  margin-top: 3rem;
}
.legal-body :deep(section) {
  display: grid;
  grid-template-columns: 0.5fr 2fr;
  gap: 2rem 3rem;
  padding: 2.5rem 0;
  border-top: 1px solid var(--color-border);
}
.legal-body :deep(section:first-child) {
  border-top: 0;
}
.legal-body :deep(h2) {
  margin: 0;
  font: 500 1.5rem/1.1 var(--font-display);
}
.legal-body :deep(.legal-copy) {
  max-width: 45rem;
}
.legal-body :deep(p),
.legal-body :deep(li) {
  color: var(--color-text-muted);
  font-size: 0.86rem;
}
.legal-body :deep(p:first-child) {
  margin-top: 0;
}
.legal-body :deep(ul) {
  padding-left: 1.2rem;
}
.legal-body :deep(dt) {
  margin-top: 1rem;
  font-weight: 600;
}
.legal-body :deep(dd) {
  margin: 0.25rem 0 0;
  color: var(--color-text-muted);
  font-size: 0.86rem;
}
.legal-body :deep(a) {
  color: var(--color-espresso);
}
.legal-body :deep(.pending-value) {
  color: #9b1c1c;
  font-weight: 500;
}
.legal-updated {
  padding-top: 2rem;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-size: 0.68rem;
}
@media (max-width: 700px) {
  .legal-hero,
  .legal-body :deep(section) {
    grid-template-columns: 1fr;
  }
  .legal-hero h1,
  .legal-hero > p:last-child {
    grid-column: 1;
  }
  .legal-body :deep(section) {
    gap: 0.8rem;
  }
}
</style>
