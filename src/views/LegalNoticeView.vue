<script setup lang="ts">
import LegalDocument from '@/components/legal/LegalDocument.vue'
import { legalConfig } from '@/config/legal'
</script>

<template>
  <LegalDocument
    label="Información legal"
    title="Aviso legal"
    intro="Información sobre el titular, las condiciones de acceso y el uso de este sitio web."
  >
    <section>
      <h2>Titular del sitio</h2>
      <div class="legal-copy">
        <dl>
          <dt>Nombre comercial</dt>
          <dd>{{ legalConfig.commercialName }}</dd>
          <dt>Titular</dt>
          <dd>{{ legalConfig.owner }}</dd>
          <template v-if="legalConfig.taxId">
            <dt>NIF/CIF</dt>
            <dd>{{ legalConfig.taxId }}</dd>
          </template>
          <dt>Domicilio</dt>
          <dd>{{ legalConfig.address }}</dd>
          <dt>Correo electrónico</dt>
          <dd><a :href="`mailto:${legalConfig.email}`">{{ legalConfig.email }}</a></dd>
          <template v-if="legalConfig.registry">
            <dt>Datos registrales</dt>
            <dd>{{ legalConfig.registry }}</dd>
          </template>
          <dt>Sitio web</dt>
          <dd>{{ legalConfig.website }}</dd>
        </dl>
      </div>
    </section>
    <section>
      <h2>Objeto</h2>
      <div class="legal-copy">
        <p>
          Este sitio presenta los servicios, el trabajo y la actividad profesional de The Eye Code
          como productora audiovisual y facilita vías de contacto para solicitar información o
          plantear proyectos.
        </p>
      </div>
    </section>
    <section>
      <h2>Uso del sitio</h2>
      <div class="legal-copy">
        <p>
          La persona usuaria se compromete a utilizar el sitio de forma lícita y a no realizar
          actuaciones que puedan dañar, interrumpir o impedir su funcionamiento. La información
          publicada tiene carácter general y puede modificarse para mantenerla actualizada.
        </p>
      </div>
    </section>
    <section>
      <h2>Propiedad intelectual</h2>
      <div class="legal-copy">
        <p>
          Salvo que se indique otra autoría, el diseño, los textos, la identidad visual y los
          materiales audiovisuales propios del sitio pertenecen a su titular o se utilizan con la
          autorización correspondiente. No se permite su reproducción o explotación fuera de los
          límites previstos legalmente sin autorización previa.
        </p>
      </div>
    </section>
    <section>
      <h2>Enlaces externos</h2>
      <div class="legal-copy">
        <p>
          Los enlaces a servicios de terceros, como WhatsApp, trasladan a la persona usuaria fuera
          de este sitio. Cada servicio externo aplica sus propias condiciones y políticas, sobre las
          que el titular de esta web no ejerce control.
        </p>
      </div>
    </section>
    <section>
      <h2>Legislación aplicable</h2>
      <div class="legal-copy">
        <p>
          Este sitio se rige por la legislación española. Cualquier controversia se someterá a los
          juzgados y tribunales que correspondan conforme a la normativa aplicable.
        </p>
      </div>
    </section>
  </LegalDocument>
</template>
