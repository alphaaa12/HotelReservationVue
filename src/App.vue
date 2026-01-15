<template>
  <div id="app">
    <SiteHeader />
    <main class="container">
      <router-view />
    </main>
    <SiteFooter />
  </div>
</template>

<script>
import SiteHeader from './components/Header.vue'
import SiteFooter from './components/Footer.vue'

export default {
  components: { SiteHeader, SiteFooter }
}
</script>

<style scoped>
.container {
  padding: 2rem 1rem;
  max-width: 1100px;
  margin: 0 auto;
}
</style>
