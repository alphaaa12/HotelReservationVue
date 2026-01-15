<template>
  <div class="reservation">
    <h2>Réserver une chambre</h2>
    <form @submit.prevent="reserve">
      <label>Date d'arrivée</label>
      <input type="date" v-model="from" required />
      <label>Date de départ</label>
      <input type="date" v-model="to" required />
      <label>Nombre de personnes</label>
      <input type="number" v-model.number="guests" min="1" required />
      <button class="btn" type="submit">Confirmer la réservation</button>
    </form>
    <div v-if="reservation" class="confirm">
      <h3>Réservation confirmée</h3>
      <p>Du {{ reservation.from }} au {{ reservation.to }} — {{ reservation.guests }} personne(s)</p>
    </div>
  </div>
</template>

<script>
export default {
  data(){ return { from:'', to:'', guests:1, reservation:null } },
  methods:{
    reserve(){
      this.reservation = { from:this.from, to:this.to, guests:this.guests }
      const bookings = JSON.parse(localStorage.getItem('bookings')||'[]')
      bookings.push(this.reservation)
      localStorage.setItem('bookings', JSON.stringify(bookings))
      alert('Réservation enregistrée !')
    }
  }
}
</script>

<style scoped>
.reservation{
    max-width:600px;
    margin:1.5rem auto}
.reservation input{
    width:100%;
    padding:0.6rem;
    border-radius:8px;
    margin-top:0.4rem;
    border:1px solid rgba(0,0,0,0.06)}
.confirm{
    margin-top:1rem;
    padding:1rem;
    background:rgba(15,23,42,0.9);
    color:#fff;
    border-radius:8px}
</style>


