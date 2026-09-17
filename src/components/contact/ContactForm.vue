<script setup lang="ts">
import { reactive } from 'vue'
import { RouterLink } from 'vue-router'

const fields = reactive({
  fullName: '',
  email: '',
  phone: '',
  company: '',
  sector: '',
  message: '',
})
</script>

<template>
  <form
    class="contact-form"
    aria-labelledby="form-title"
    aria-describedby="form-status"
    @submit.prevent
  >
    <div class="form-heading">
      <h3 id="form-title">Cuéntanos tu proyecto.</h3>
      <p>Los campos con * son obligatorios.</p>
    </div>
    <div class="form-grid">
      <div class="field">
        <label for="contact-name">Nombre y apellidos *</label>
        <input
          id="contact-name"
          v-model="fields.fullName"
          name="name"
          autocomplete="name"
          required
          maxlength="120"
        />
      </div>
      <div class="field">
        <label for="contact-email">Correo electrónico *</label>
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
      <div class="field">
        <label for="contact-phone">Teléfono <span>(opcional)</span></label>
        <input
          id="contact-phone"
          v-model="fields.phone"
          name="phone"
          type="tel"
          autocomplete="tel"
          maxlength="40"
        />
      </div>
      <div class="field">
        <label for="contact-company">Empresa <span>(opcional)</span></label>
        <input
          id="contact-company"
          v-model="fields.company"
          name="company"
          autocomplete="organization"
          maxlength="160"
        />
      </div>
      <div class="field full-width">
        <label for="contact-sector">Sector de especialización <span>(opcional)</span></label>
        <input
          id="contact-sector"
          v-model="fields.sector"
          name="sector"
          placeholder="Por ejemplo: cultura, moda, gastronomía…"
          maxlength="160"
        />
      </div>
      <div class="field full-width">
        <label for="contact-message">¿En qué podemos ayudarte? *</label>
        <textarea
          id="contact-message"
          v-model="fields.message"
          name="message"
          rows="5"
          required
          maxlength="5000"
          placeholder="Cuéntanos tu idea, qué necesitas y cuándo te gustaría hacerlo realidad."
        ></textarea>
      </div>
    </div>
    <div class="privacy-row">
      <input
        id="contact-privacy"
        name="privacy"
        type="checkbox"
        required
        aria-describedby="privacy-status"
      />
      <label for="contact-privacy">
        He leído la <RouterLink to="/politica-privacidad">política de privacidad</RouterLink>. *
      </label>
    </div>
    <p id="privacy-status" class="privacy-note">
      Debes aceptar la política de privacidad antes de enviar el formulario.
    </p>
    <div class="form-footer">
      <button class="pill submit-button" type="submit" disabled aria-describedby="form-status">
        Enviar mensaje <span aria-hidden="true">↗</span>
      </button>
      <p id="form-status" role="status">
        El envío del formulario todavía no está disponible. Por ahora, puedes escribirnos por
        WhatsApp.
      </p>
    </div>
  </form>
</template>

<style scoped>
.contact-form {
  margin-top: 3rem;
  padding-top: 2.5rem;
  border-top: 1px solid var(--color-border);
  max-width: 58rem;
}
.form-heading h3 {
  font: 400 clamp(2rem, 4vw, 3rem)/1.1 var(--font-display);
  margin: 0 0 1rem;
}
.form-heading p,
.privacy-note {
  color: var(--color-text-muted);
  font-size: 0.75rem;
}
.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.8rem 2rem;
  margin-top: 2rem;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}
.field label,
.privacy-row label {
  font-size: 0.8rem;
}
.field label span {
  color: var(--color-text-muted);
}
.field input,
.field textarea {
  width: 100%;
  min-width: 0;
  padding: 0.95rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 3px;
  background: var(--color-background);
  color: var(--color-espresso);
  font-size: 1rem;
}
.field input::placeholder,
.field textarea::placeholder {
  color: var(--color-text-muted);
  opacity: 1;
}
.field textarea {
  resize: vertical;
  min-height: 10rem;
}
.full-width {
  grid-column: 1 / -1;
}
.privacy-row {
  display: flex;
  align-items: flex-start;
  gap: 0.8rem;
  margin-top: 2rem;
}
.privacy-row input {
  width: 1.1rem;
  height: 1.1rem;
  margin: 0.2rem 0 0;
  flex-shrink: 0;
  accent-color: var(--color-espresso);
}
.privacy-note {
  margin-top: 0.6rem;
}
.form-footer {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-top: 1.8rem;
}
.submit-button {
  gap: 2rem;
  padding: 1rem 1.5rem;
  border: 1px solid var(--color-border);
  background: var(--color-beige);
  color: var(--color-espresso);
  font-size: 0.85rem;
  white-space: nowrap;
  cursor: not-allowed;
}
.form-footer p {
  max-width: 25rem;
  font-size: 0.75rem;
  color: var(--color-text-muted);
}
@media (max-width: 600px) {
  .form-grid {
    grid-template-columns: 1fr;
    gap: 1.4rem;
  }
  .form-footer {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.5rem;
  }
}
</style>
