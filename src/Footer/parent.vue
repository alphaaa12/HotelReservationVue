<template>
  <div>
    <h1>Page de contact</h1>
    
    <contact @form-sent="handleFormSent" />

    <div v-if="receivedData">
      <h3>Données reçues du formulaire :</h3>
      <p>Nom: {{ receivedData.name }}</p>
      <p>Email: {{ receivedData.email }}</p>
      <p>Message: {{ receivedData.message }}</p>
    </div>
  </div>
</template>

<script>
import Contact from './contact.vue';
import ContactForm from './contact.vue';

export default {
  components: { contact: ContactForm },
  data() {
    return {
      receivedData: null,
    };
  },
  methods: {
    handleFormSent(formData) {
      // Cette méthode récupère les données envoyées par l'enfant
      this.receivedData = formData;
      console.log('Données reçues du formulaire:', formData);
    },
  },
};
</script>
