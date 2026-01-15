
<template>
  <div class="auth-card">
    <h2>Connexion</h2>
    <form @submit.prevent="login">
      <label>Email</label>
      <input v-model="email" type="email" required />
      <label>Mot de passe</label>
      <input v-model="password" type="password" required />
      <button class="btn" type="submit">Se connecter</button>
    </form>
  </div>
</template>

<script>
export default {
  data(){ return { email:'', password:'' } },
  methods:{
    login(){
      const user = JSON.parse(localStorage.getItem('user'))
      if(user && user.email === this.email){
        localStorage.setItem('auth', JSON.stringify({logged:true,email:this.email}))
        this.$router.push('/')
      }else{
        alert('Utilisateur non trouvé. Créez un compte')
        this.$router.push('/register')
      }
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
    background:transparent;color:inherit}
.btn{
    margin-top:1rem}
</style>