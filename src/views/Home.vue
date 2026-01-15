<template>
  <section class="hero">
    <div class="hero-inner">
      <h1>Bienvenue — Réservez votre séjour en 3 clics</h1>
      <p>Application de réservation d'hôtel .</p>
      <div class="actions">
        <router-link to="/reservation" class="btn">Réserver maintenant</router-link>
        <router-link to="/register" class="btn-secondary">Créer un compte</router-link>
      </div>
    </div>
    <div class="hero-cards">
      <div class="card">Chambres confort</div>
      <div class="card">Meilleurs tarifs</div>
      <div class="card">Support 24/7</div>
    </div>
  </section>
</template>

<script>
export default {}
</script>

<style scoped>
.hero{
    display:grid;
    grid-template-columns:1fr 350px;
    gap:2rem;
    align-items:center}
.hero-inner h1{
    font-size:2rem;
    margin-bottom:0.5rem
}
.actions{
    margin-top:1rem
}
.btn{
    display:inline-block;
    padding:0.6rem 1rem;
    background:#f59e0b;
    color:#071033;
    border-radius:8px;
    text-decoration:none}
.btn-secondary{
    margin-left:0.6rem
}
.hero-cards{
    display:flex;
    flex-direction:column;
    gap:1rem}
.card{
    background:linear-gradient(180deg,#111827,#0b1220);
    padding:1rem;
    border-radius:10px;
    color:#fff;
    box-shadow:0 6px 18px rgba(2,6,23,0.5)}
@media (max-width:800px)
{.hero{grid-template-columns:1fr}
.hero-cards{flex-direction:row;overflow:auto}}
</style>
