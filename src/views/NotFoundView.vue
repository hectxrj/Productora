<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section aria-labelledby="not-found-title">
    <p>404</p>
    <h1 id="not-found-title">Página no encontrada</h1>
    <p>La dirección que buscas no existe.</p>
    <RouterLink :to="{ name: 'home' }">Volver al inicio</RouterLink>
  </section>
</template>
