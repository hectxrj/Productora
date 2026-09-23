<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'

const fields = reactive({
  name: '',
  email: '',
  phone: '',
  reason: '',
  portfolio: '',
  message: '',
})

const isTalent = computed(() => fields.reason === 'talent')
const privacyAccepted = ref(false)
const website = ref('')
const isSubmitting = ref(false)
const formStatus = ref('')

async function handleSubmit(event: Event) {
  const form = event.currentTarget as HTMLFormElement
  if (!form.reportValidity()) return

  isSubmitting.value = true
  formStatus.value = 'Enviando mensaje…'

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...fields,
        privacy: privacyAccepted.value,
        website: website.value,
      }),
    })
    const result = (await response.json()) as { error?: string }

    if (!response.ok) throw new Error(result.error || 'No se ha podido enviar el mensaje.')

    Object.assign(fields, {
      name: '',
      email: '',
      phone: '',
      reason: '',
      portfolio: '',
      message: '',
    })
    privacyAccepted.value = false
    website.value = ''
    formStatus.value = 'Mensaje enviado. Gracias, te responderemos lo antes posible.'
  } catch (error) {
    formStatus.value = error instanceof Error ? error.message : 'No se ha podido enviar el mensaje.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form
    class="contact-form"
    aria-label="Formulario de contacto"
    aria-describedby="form-status"
    @submit.prevent="handleSubmit"
  >
    <div class="website-field" aria-hidden="true">
      <label for="contact-website">No rellenar este campo</label>
      <input
        id="contact-website"
        v-model="website"
        name="website"
        type="text"
        tabindex="-1"
        autocomplete="off"
      />
    </div>

    <div class="field-row">
      <div class="field">
        <label for="contact-name">Nombre <span aria-hidden="true">*</span></label>
        <input
          id="contact-name"
          v-model="fields.name"
          name="name"
          autocomplete="name"
          required
          minlength="2"
          maxlength="120"
        />
      </div>

      <div class="field">
        <label for="contact-email">Email <span aria-hidden="true">*</span></label>
        <input
          id="contact-email"
          v-model="fields.email"
          name="email"
          type="email"
          autocomplete="email"
          required
          maxlength="254"
        />
      </div>
    </div>

    <div class="field">
      <label for="contact-phone">Teléfono <span>(opcional)</span></label>
      <input
        id="contact-phone"
        v-model="fields.phone"
        name="phone"
        type="tel"
        inputmode="tel"
        autocomplete="tel"
        maxlength="40"
      />
    </div>

    <div class="field select-field">
      <label for="contact-reason">Motivo del contacto <span aria-hidden="true">*</span></label>
      <select id="contact-reason" v-model="fields.reason" name="reason" required>
        <option value="" disabled>Selecciona una opción</option>
        <option value="project">Proyecto / empresa</option>
        <option value="general">Consulta general</option>
        <option value="talent">Artista / talento</option>
        <option value="collaboration">Colaboración</option>
        <option value="other">Otro</option>
      </select>
    </div>

    <div class="field message-field">
      <label for="contact-message">Tu mensaje <span aria-hidden="true">*</span></label>
      <textarea
        id="contact-message"
        v-model="fields.message"
        name="message"
        rows="5"
        required
        maxlength="5000"
      ></textarea>
    </div>

    <Transition name="field-reveal">
      <div v-if="isTalent" class="field portfolio-field">
        <label for="contact-portfolio">Portfolio / enlace / CV <span>(opcional)</span></label>
        <input
          id="contact-portfolio"
          v-model="fields.portfolio"
          name="portfolio"
          type="url"
          inputmode="url"
          autocomplete="url"
          placeholder="https://"
          maxlength="500"
        />
      </div>
    </Transition>

    <div class="privacy-row">
      <input
        id="contact-privacy"
        v-model="privacyAccepted"
        name="privacy"
        type="checkbox"
        required
      />
      <label for="contact-privacy">
        He leído y acepto la
        <RouterLink to="/politica-privacidad">política de privacidad</RouterLink>.
      </label>
    </div>

    <div class="form-footer">
      <button type="submit" :disabled="isSubmitting" aria-describedby="form-status">
        {{ isSubmitting ? 'Enviando…' : 'Enviar mensaje' }}
      </button>
      <p id="form-status" role="status" aria-live="polite">{{ formStatus }}</p>
    </div>
  </form>
</template>

<style scoped>
.contact-form {
  width: 100%;
  color: var(--color-espresso);
}
.website-field {
  position: absolute;
  overflow: hidden;
  width: 1px;
  height: 1px;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
}
.field-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.5rem, 3vw, 3rem);
}
.field {
  position: relative;
  display: grid;
  gap: 0.55rem;
  margin-bottom: clamp(1.35rem, 2.5vw, 2.2rem);
}
.field label {
  color: var(--color-text-muted);
  font-size: 0.66rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.field label span {
  letter-spacing: 0;
  text-transform: none;
}
.field input,
.field textarea,
.field select {
  width: 100%;
  min-width: 0;
  padding: 0.35rem 0 0.75rem;
  border: 0;
  border-bottom: 1px solid color-mix(in srgb, var(--color-espresso) 34%, transparent);
  border-radius: 0;
  outline: 0;
  background: transparent;
  color: var(--color-espresso);
  font-size: 1rem;
  transition: border-color 180ms ease;
}
.field input:focus,
.field textarea:focus,
.field select:focus {
  border-color: var(--color-espresso);
}
.field textarea {
  min-height: 7rem;
  resize: vertical;
}
.field select {
  appearance: none;
  padding-right: 2rem;
  cursor: pointer;
}
.privacy-row {
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  margin-top: 0.25rem;
}
.privacy-row input {
  width: 1rem;
  height: 1rem;
  margin: 0.18rem 0 0;
  flex: 0 0 auto;
  accent-color: var(--color-espresso);
}
.privacy-row label {
  font-size: 0.72rem;
  line-height: 1.55;
}
.form-footer {
  display: grid;
  gap: 0.75rem;
  margin-top: 1.6rem;
}
.form-footer button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 1rem 1.15rem;
  border: 1px solid var(--color-espresso);
  background: var(--color-espresso);
  color: var(--color-ivory);
  cursor: pointer;
  font-size: 0.76rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: background-color 180ms ease;
}
.form-footer button:disabled {
  cursor: wait;
  opacity: 0.65;
}
@media (hover: hover) and (pointer: fine) {
  .form-footer button:hover {
    background: var(--color-charcoal);
  }
}
.form-footer p {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 0.69rem;
}
.field-reveal-enter-active,
.field-reveal-leave-active {
  overflow: hidden;
  transition:
    opacity 220ms ease,
    transform 220ms ease;
}
.field-reveal-enter-from,
.field-reveal-leave-to {
  opacity: 0;
  transform: translateY(-0.5rem);
}
@media (max-width: 600px) {
  .field-row {
    grid-template-columns: 1fr;
    gap: 0;
  }
  .field {
    margin-bottom: 1.35rem;
  }
}
</style>
