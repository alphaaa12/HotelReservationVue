<template>
  <div>
    <h2>Formulaire de contact</h2>
    <input v-model="form.name" placeholder="Nom" />
    <input v-model="form.email" placeholder="Email" />
    <textarea v-model="form.message" placeholder="Message"></textarea>
    <button @click="sendForm">Envoyer</button>

    <p v-if="sent">Message envoyé ! ✅</p>
  </div>
</template>

<script>
export default {
  props: [], 
  data() {
    return {
      form: { name: '', email: '', message: '' },
      sent: false,
    };
  },
  methods: {
    sendForm() {
      this.sent = true;
    
      this.$emit('form-sent', this.form);
     
      this.form = { name: '', email: '', message: '' };
    },
  },
};
</script>


<style scoped>
.page { 
    max-width: 600px; 
    margin: auto;
 }
textarea, input {
     width: 100%;
      margin-top: 6px; 
      padding: 10px;
       border-radius: 8px; 
    }
.success {
     margin-top: 1rem;
      background: green;
       padding: 10px;
        border-radius: 6px;
         }
</style>
