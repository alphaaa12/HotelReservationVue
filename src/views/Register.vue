
<template>
  <div class="auth-card">
    <h2>Créer un compte</h2>
    <form @submit.prevent="submit">
      <label>Nom</label>
      <input v-model="form.name" required />
      <label>Email</label>
      <input v-model="form.email" type="email" required />
      <label>Mot de passe</label>
      <input v-model="form.password" type="password" required />
      <button class="btn" type="submit">S'inscrire</button>
    </form>
  </div>
</template>

<script>
export default {
  data(){
    return { form:{name:'',email:'',password:''} }
  },
  methods:{
    submit(){
      localStorage.setItem('user', JSON.stringify({name:this.form.name,email:this.form.email}))
      this.$router.push('/login')
    }
  }
}
</script>

<style scoped>
.auth-card{
    max-width:420px;
    margin:2rem auto;
    padding:1.4rem;
    border-radius:12px;
    background:linear-gradient(180deg,#0b1220,#071033);
    color:#e6eef8}
.auth-card label{
    display:block;
    margin-top:0.8rem}
.auth-card input{
    width:100%;
    padding:0.6rem;
    border-radius:8px;
    border:1px solid rgba(255,255,255,0.06);
    background:transparent;
    color:inherit}
.btn{
    margin-top:1rem
    }
</style>

