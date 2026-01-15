
<template>
  <header class="site-header">
    <div class="logo">Nalouti<span>Hôtel</span></div>
    <nav>
      <router-link to="/">Accueil</router-link>
      <router-link to="/reservation">Réservation</router-link>
      <router-link to="/register">Register</router-link>
      <router-link to="/login">Login</router-link>
    </nav>
  </header>
</template>

<script>
export default {}
</script>

<style scoped>
.site-header{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:1rem 2rem;
  background:linear-gradient(90deg,#0f172a,#1f2937);color:white;
  box-shadow:0 4px 16px rgba(2,6,23,0.4);
  border-radius:0 0 12px 12px;
}
.logo{
    font-weight:700;
    font-size:1.2rem
}
.logo span{
    color:#fbbf24;
    margin-left:6px
}
nav a{
    color:rgba(255,255,255,0.9);
    margin-left:1rem;text-decoration:none
}
nav a.router-link-active{
    font-weight:700;
    border-bottom:2px solid #fbbf24;
    padding-bottom:4px}
</style>
