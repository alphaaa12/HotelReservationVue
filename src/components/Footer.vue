<template>
  <footer class="site-footer">
    <div class="wrap">
      <p>© {{ year }} Nalouti Hôtel — réservation d'hôtel simple et rapide</p>
      <div class="links">
       <router-link to="/About">À propos</router-link>
       <router-link to="/contact">Contact</router-link>
       <router-link to="/Policy">Politique</router-link>

      </div>
    </div>
  </footer>
</template>

<script>
export default {
  data(){ return { year: new Date().getFullYear() } }
}
</script>

<style scoped>
.site-footer{
    background:#0b1220;
    color:#cbd5e1;
    padding:1.2rem;
    border-top:1px solid rgba(255,255,255,0.03)
}
.wrap{
    display:flex;
    justify-content:space-between;
    align-items:center;
    max-width:1100px;
    margin:0 auto
}
.links a{
    margin-left:1rem;
    color:inherit;
    text-decoration:none
    }
</style>
