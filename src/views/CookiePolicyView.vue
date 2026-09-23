<script setup lang="ts">
import LegalDocument from '@/components/legal/LegalDocument.vue'
import { openCookieSettings } from '@/services/analytics'
</script>

<template>
  <LegalDocument
    label="Información técnica"
    title="Política de cookies"
    intro="Información sobre las cookies y tecnologías de almacenamiento utilizadas actualmente."
  >
    <section>
      <h2>Situación actual</h2>
      <div class="legal-copy">
        <p>
          Esta web utiliza cookies técnicas necesarias y, únicamente cuando la persona usuaria lo
          acepta, cookies analíticas de Google Analytics. No utiliza actualmente cookies
          publicitarias ni de personalización. Los vídeos y las tipografías se alojan localmente.
        </p>
      </div>
    </section>
    <section>
      <h2>Almacenamiento técnico</h2>
      <div class="legal-copy">
        <p>
          El navegador guarda localmente la clave <code>tec-cookie-consent</code> para recordar si
          se han aceptado o rechazado las cookies analíticas. Su finalidad es conservar esa elección
          y evitar solicitarla en cada visita.
        </p>
      </div>
    </section>
    <section>
      <h2>Google Analytics</h2>
      <div class="legal-copy">
        <p>
          Si aceptas las cookies analíticas, Google Analytics permite conocer de forma agregada cómo
          se utiliza el sitio, qué páginas se visitan y desde qué tipos de dispositivo se accede. La
          información se utiliza para analizar y mejorar el funcionamiento de la web.
        </p>

        <p>
          Google Analytics se carga mediante Google Tag Manager y permanece bloqueado mientras no
          exista consentimiento.
        </p>
      </div>
    </section>
    <section>
      <h2>Servicios de terceros</h2>
      <div class="legal-copy">
        <p>
          El enlace de WhatsApp solo conecta con ese servicio cuando decides pulsarlo. A partir de
          ese momento se aplican las tecnologías y políticas del proveedor externo. El alojamiento
          web puede conservar registros técnicos de seguridad y funcionamiento, como direcciones IP,
          conforme a las condiciones del proveedor de infraestructura.
        </p>
      </div>
    </section>
    <section>
      <h2>Configurar o retirar el consentimiento</h2>
      <div class="legal-copy">
        <p>
          Puedes aceptar o rechazar las cookies analíticas desde el aviso inicial. También puedes
          cambiar tu elección en cualquier momento desde esta página. Al retirarlo, se eliminan las
          cookies analíticas accesibles desde este sitio y Google Analytics deja de cargarse.
        </p>
        <button class="cookie-settings-button" type="button" @click="openCookieSettings">
          Configurar cookies
        </button>
      </div>
    </section>
    <section>
      <h2>Control del navegador</h2>
      <div class="legal-copy">
        <p>
          Puedes consultar y borrar cookies o almacenamiento local desde la configuración de tu
          navegador. Al hacerlo, el aviso informativo podrá mostrarse de nuevo.
        </p>
      </div>
    </section>
  </LegalDocument>
</template>

<style scoped>
.cookie-settings-button {
  margin-top: 0.5rem;
  padding: 0.75rem 1rem;
  border: 1px solid currentColor;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font: inherit;
}
</style>
