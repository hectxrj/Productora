<script setup lang="ts">
import LegalDocument from '@/components/legal/LegalDocument.vue'
import { legalConfig } from '@/config/legal'
</script>

<template>
  <LegalDocument
    label="Protección de datos"
    title="Política de privacidad"
    intro="Cómo se tratan los datos personales cuando una persona contacta con The Eye Code."
  >
    <section>
      <h2>Responsable</h2>
      <div class="legal-copy">
        <dl>
          <dt>Responsable del tratamiento</dt>
          <dd>{{ legalConfig.owner }}</dd>
          <template v-if="legalConfig.taxId">
            <dt>NIF/CIF</dt>
            <dd>{{ legalConfig.taxId }}</dd>
          </template>
          <dt>Dirección</dt>
          <dd>{{ legalConfig.address }}</dd>
          <dt>Contacto de privacidad</dt>
          <dd><a :href="`mailto:${legalConfig.email}`">{{ legalConfig.email }}</a></dd>
        </dl>
      </div>
    </section>
    <section>
      <h2>Datos y finalidades</h2>
      <div class="legal-copy">
        <p>Cuando contactas con nosotros podemos tratar:</p>
        <ul>
          <li>Datos identificativos y de contacto.</li>
          <li>Empresa, sector y datos profesionales facilitados voluntariamente.</li>
          <li>El contenido de la consulta y la información necesaria para responderla.</li>
        </ul>
        <p>
          Los utilizaremos para atender consultas, preparar propuestas, gestionar una posible
          relación profesional y cumplir las obligaciones legales derivadas de ella.
        </p>
      </div>
    </section>
    <section>
      <h2>Base jurídica</h2>
      <div class="legal-copy">
        <p>
          La gestión de consultas y presupuestos se basa en la aplicación de medidas
          precontractuales solicitadas por la persona interesada. Cuando exista una relación
          contractual, el tratamiento será necesario para ejecutarla y cumplir las obligaciones
          legales aplicables. Las comunicaciones comerciales, si se incorporan en el futuro,
          requerirán una base jurídica específica y la posibilidad de oponerse o retirar el
          consentimiento.
        </p>
      </div>
    </section>
    <section>
      <h2>Conservación</h2>
      <div class="legal-copy">
        <p>
          Las consultas se conservarán durante el tiempo necesario para atenderlas. Si generan una
          relación profesional, los datos se mantendrán mientras esta permanezca vigente y durante
          los plazos exigidos para atender posibles responsabilidades legales.
        </p>
      </div>
    </section>
    <section>
      <h2>Destinatarios</h2>
      <div class="legal-copy">
        <p>
          Podrán acceder a los datos proveedores tecnológicos necesarios para alojar y mantener la
          web y gestionar el envío de los mensajes, incluidos Vercel y Resend, bajo las garantías
          contractuales correspondientes. Si contactas mediante WhatsApp, tus datos también serán
          tratados por dicho proveedor conforme a sus propias condiciones. No se venderán datos
          personales a terceros.
        </p>
      </div>
    </section>
    <section>
      <h2>Tus derechos</h2>
      <div class="legal-copy">
        <p>
          Puedes solicitar acceso, rectificación, supresión, oposición, limitación o portabilidad
          escribiendo a <a :href="`mailto:${legalConfig.email}`">{{ legalConfig.email }}</a> e
          indicando el derecho que deseas ejercer. También puedes presentar una reclamación ante la
          <a href="https://www.aepd.es/" target="_blank" rel="noopener noreferrer"
            >Agencia Española de Protección de Datos</a
          >.
        </p>
      </div>
    </section>
    <section>
      <h2>Formulario de contacto</h2>
      <div class="legal-copy">
        <p>
          Los datos que envíes mediante el formulario se utilizarán para recibir y responder tu
          consulta. El mensaje se procesa mediante la infraestructura de Vercel y se envía por
          correo electrónico a través de Resend.
        </p>
      </div>
    </section>
  </LegalDocument>
</template>
