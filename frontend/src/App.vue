<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <!-- App.vue sekarang hanya sebagai container utama. 
       Layout dikelola secara modular melalui router (LandingLayout, AuthLayout, AppLayout) -->
  <div class="min-h-screen bg-slate-50 font-sans selection:bg-primary selection:text-white">
    <RouterView />
  </div>
</template>

<style>
/* Reset dasar atau style global jika diperlukan */
body {
  margin: 0;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>
