<script setup lang="ts">
import LegalDocument from '@/components/legal/LegalDocument.vue'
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
          Esta web no utiliza actualmente cookies analíticas, publicitarias, de personalización ni
          de seguimiento. Tampoco carga vídeos o tipografías desde plataformas externas.
        </p>
      </div>
    </section>
    <section>
      <h2>Almacenamiento técnico</h2>
      <div class="legal-copy">
        <p>
          El navegador guarda localmente la clave <code>tec-cookie-notice-dismissed</code> cuando
          cierras el aviso informativo. Su única finalidad es recordar que ya lo has visto. No se
          envía al servidor, no permite elaborar perfiles y permanece hasta que elimines los datos
          locales del navegador.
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
      <h2>Cambios futuros</h2>
      <div class="legal-copy">
        <p>
          Si en el futuro se añaden analítica, publicidad, contenido incrustado u otras tecnologías
          no necesarias, se actualizará esta política y se solicitará consentimiento antes de
          activarlas. Las opciones de aceptar y rechazar se ofrecerán con la misma visibilidad.
        </p>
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
