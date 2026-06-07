<script setup>
import LandingHero from '../features/landing/components/LandingHero.vue'
import LandingFeatures from '../features/landing/components/LandingFeatures.vue'
import LandingSolution from '../features/landing/components/LandingSolution.vue'
import LandingPricing from '../features/landing/components/LandingPricing.vue'
import LandingCTA from '../features/landing/components/LandingCTA.vue'
</script>

<template>
  <div class="flex flex-col">
    <LandingHero />
    <LandingFeatures />
    <LandingSolution />
    <LandingPricing />
    <LandingCTA />
  </div>
</template>
