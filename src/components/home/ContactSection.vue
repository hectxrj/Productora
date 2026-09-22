<script setup lang="ts">
import { nextTick, ref } from 'vue'
import ContactForm from '@/components/contact/ContactForm.vue'

const props = withDefaults(defineProps<{ initiallyOpen?: boolean; page?: boolean }>(), {
  initiallyOpen: false,
  page: false,
})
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
  <section
    id="contacto"
    class="home-section contact-section"
    :class="{ 'contact-section--page': page }"
    aria-labelledby="contact-title"
  >
    <div class="container contact-layout">
      <div class="contact-intro">
        <h1
          v-if="page"
          id="contact-title"
          class="section-title animated-title"
          aria-label="Hablemos."
        >
          <span
            v-for="(letter, index) in 'Hablemos.'.split('')"
            :key="`${letter}-${index}`"
            aria-hidden="true"
            :style="{ '--letter-index': index }"
            >{{ letter }}</span
          >
        </h1>
        <h2 v-else id="contact-title" class="section-title">Hablemos.</h2>

        <p class="contact-copy">
          ¿Tienes un proyecto, una idea o simplemente quieres contarnos algo? Escríbenos.
        </p>
        <p class="talent-copy">
          ¿Eres artista, creador/a o tienes un talento que quieras enseñarnos?
          <strong>También queremos conocerte.</strong>
        </p>

        <div class="contact-actions">
          <button
            v-if="!page"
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
            class="whatsapp-link"
            :href="whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar por WhatsApp (se abre en otra pestaña)"
          >
            <svg aria-hidden="true" viewBox="0 0 32 32">
              <path
                fill="currentColor"
                d="M16.04 3.2A12.7 12.7 0 0 0 5.1 22.36L3.2 28.8l6.6-1.75A12.78 12.78 0 1 0 16.04 3.2Zm0 22.96c-2.15 0-4.24-.63-6.02-1.82l-.43-.28-3.92 1.04 1.06-3.82-.3-.46a10.26 10.26 0 1 1 9.61 5.34Zm5.63-7.69c-.31-.15-1.82-.9-2.1-1-.28-.1-.49-.15-.7.16-.2.3-.8 1-1 1.2-.18.2-.36.23-.67.08-.31-.16-1.3-.48-2.48-1.53a9.32 9.32 0 0 1-1.72-2.14c-.18-.31-.02-.48.14-.63.14-.14.31-.36.46-.54.16-.18.21-.31.31-.51.1-.2.05-.39-.02-.54-.08-.16-.7-1.68-.95-2.3-.25-.6-.5-.52-.7-.53h-.59c-.2 0-.54.08-.82.39-.28.3-1.08 1.05-1.08 2.57s1.1 2.98 1.26 3.19c.15.2 2.18 3.32 5.27 4.66.74.32 1.31.5 1.76.65.74.24 1.41.2 1.94.13.6-.09 1.82-.75 2.08-1.47.26-.72.26-1.34.18-1.47-.07-.13-.28-.2-.59-.36Z"
              />
            </svg>
            WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div v-show="formOpen" id="contact-form-panel" ref="formContainer" class="form-panel">
        <ContactForm />
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  position: relative;
  overflow: hidden;
  background: var(--color-beige);
}
.contact-section--page {
  min-height: 100svh;
  padding-block: clamp(8.5rem, 14vw, 11rem) clamp(5rem, 8vw, 8rem);
  background:
    radial-gradient(circle at 14% 75%, rgb(217 203 187 / 24%), transparent 26rem),
    var(--color-beige);
}
.contact-section--page .contact-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.86fr) minmax(24rem, 0.74fr);
  gap: clamp(3rem, 9vw, 9rem);
  align-items: start;
}
.contact-section .section-title {
  margin: 0;
  font: 400 clamp(4.8rem, 10vw, 9.5rem) / 0.8 var(--font-display);
  letter-spacing: -0.055em;
}
.animated-title {
  display: flex;
  width: fit-content;
  perspective: 1000px;
}
.animated-title > span {
  display: inline-block;
  opacity: 0;
  transform: translateY(0.22em) rotateX(90deg);
  transform-origin: 50% 70%;
  transform-style: preserve-3d;
  filter: blur(8px);
  animation: title-letter-reveal 680ms var(--ease-cinematic) forwards;
  animation-delay: calc(100ms + var(--letter-index) * 65ms);
  will-change: transform, opacity, filter;
}
@keyframes title-letter-reveal {
  to {
    opacity: 1;
    transform: translateY(0) rotateX(0);
    filter: blur(0);
  }
}
.contact-copy {
  max-width: 34rem;
  margin: clamp(2rem, 4vw, 3.5rem) 0 0;
  color: var(--color-espresso);
  font: 400 clamp(1.35rem, 2.15vw, 2.1rem) / 1.15 var(--font-display);
}
.talent-copy {
  max-width: 36rem;
  margin: 1.6rem 0 0;
  color: var(--color-text-muted);
  font-size: clamp(0.88rem, 1.2vw, 1rem);
  line-height: 1.6;
}
.talent-copy strong {
  display: block;
  color: var(--color-espresso);
  font-weight: 500;
}
.contact-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
}
.contact-image {
  width: min(100%, 32rem);
  margin: clamp(2.5rem, 5vw, 4.5rem) 0 0;
}
.contact-image img {
  width: 100%;
  height: clamp(8.5rem, 16vw, 12rem);
  object-fit: cover;
  object-position: 50% 51%;
  filter: saturate(0.62) sepia(0.12) contrast(0.96);
}
.contact-image figcaption {
  margin-top: 0.65rem;
  color: var(--color-text-muted);
  font-size: 0.61rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.form-panel {
  width: 100%;
  scroll-margin-top: 2rem;
}
.form-toggle {
  gap: 1.5rem;
  padding: 0.85rem 1.2rem;
  border: 1px solid var(--color-espresso);
  background: var(--color-espresso);
  color: var(--color-background);
  cursor: pointer;
  font-size: 0.8rem;
}
.whatsapp-link {
  display: inline-flex;
  gap: 0.65rem;
  align-items: center;
  padding: 0.8rem 1.1rem;
  border: 1px solid #1f8f52;
  border-radius: 999px;
  background: #1f8f52;
  color: #fff;
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-decoration: none;
  text-transform: uppercase;
  transition:
    background-color 180ms ease,
    border-color 180ms ease;
}
.whatsapp-link svg {
  width: 1.15rem;
  height: 1.15rem;
  flex: 0 0 auto;
}
@media (hover: hover) and (pointer: fine) {
  .form-toggle:hover {
    background: var(--color-charcoal);
  }
  .whatsapp-link:hover span {
    transform: translate(0.15rem, -0.15rem);
  }
  .whatsapp-link:hover {
    border-color: #187944;
    background: #187944;
  }
}
@media (max-width: 850px) {
  .contact-section--page .contact-layout {
    grid-template-columns: 1fr;
    gap: 3.5rem;
  }
  .contact-section .section-title {
    font-size: clamp(4.5rem, 21vw, 7rem);
  }
  .contact-image {
    width: 100%;
    margin-top: 2.5rem;
  }
  .contact-image img {
    height: clamp(10rem, 42vw, 15rem);
  }
}
@media (prefers-reduced-motion: reduce) {
  .animated-title > span {
    opacity: 1;
    transform: none;
    filter: none;
    animation: none;
  }
}
</style>
