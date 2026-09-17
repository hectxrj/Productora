<script setup lang="ts">
import { ref, nextTick } from 'vue'
import ContactForm from '@/components/contact/ContactForm.vue'

const props = withDefaults(defineProps<{ initiallyOpen?: boolean }>(), { initiallyOpen: false })
const formOpen = ref(props.initiallyOpen)
const formContainer = ref<HTMLElement>()
async function toggleForm() {
  formOpen.value = !formOpen.value
  if (formOpen.value) {
    await nextTick()
    formContainer.value?.querySelector('input')?.focus({ preventScroll: true })
    formContainer.value?.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    })
  }
}

const whatsappNumber = '34630146297'
const message = 'Hola, me gustaría hablar sobre un proyecto.'
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
</script>

<template>
  <section id="contacto" class="home-section contact-section" aria-labelledby="contact-title">
    <div class="container">
      <p class="eyebrow">El siguiente paso</p>
      <h2 id="contact-title" class="section-title">
        ¿Tienes un proyecto en mente?<br /><em>Hablemos.</em>
      </h2>
      <p class="contact-copy">Cuéntanos tu idea. Nos encantará conocer tu próxima historia.</p>
      <div class="contact-actions">
        <button
          class="pill form-toggle"
          type="button"
          :aria-expanded="formOpen"
          aria-controls="contact-form-panel"
          @click="toggleForm"
        >
          {{ formOpen ? 'Cerrar formulario' : 'Escríbenos' }}
          <span aria-hidden="true">{{ formOpen ? '−' : '+' }}</span>
        </button>
        <a
          class="pill whatsapp-link"
          :href="whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp (se abre en otra pestaña)"
        >
          Contactar por WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div v-show="formOpen" id="contact-form-panel" ref="formContainer" class="form-panel">
        <ContactForm />
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  background: var(--color-beige);
}
.contact-section .section-title {
  font-size: clamp(3.5rem, 8vw, 8rem);
}
.contact-copy {
  color: var(--color-text-muted);
  font-size: 0.85rem;
}
.contact-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-top: 1.5rem;
}
.form-panel {
  scroll-margin-top: 2rem;
}
.form-toggle {
  border: 1px solid var(--color-espresso);
  cursor: pointer;
}
.form-toggle,
.whatsapp-link {
  gap: 1.5rem;

  padding: 1rem 1.5rem;
  background: var(--color-espresso);
  color: var(--color-background);
  font-size: 0.85rem;
}
@media (hover: hover) and (pointer: fine) {
  .form-toggle:hover,
  .whatsapp-link:hover {
    background: var(--color-charcoal);
  }
}
</style>
