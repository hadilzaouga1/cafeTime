<template>
  <div class="contact-page">
    <div class="container section">
      <div class="contact-header text-center mb-5" v-scroll-animate>
        <h1 class="title">Contactez-nous</h1>
        <p class="section-text">Une question, une réservation spéciale ? Nous sommes à votre écoute</p>
      </div>

      <div class="row justify-content-center">
        <!-- Formulaire de contact -->
        <div class="col-lg-8" v-scroll-animate>
          <div class="contact-card">
            <h3 class="text-gold mb-4">📬 Envoyez-nous un message</h3>
            
            <form @submit.prevent="sendMessage" class="contact-form">
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label for="name" class="form-label">Nom complet *</label>
                  <input 
                    v-model="form.name"
                    type="text" 
                    class="form-control" 
                    id="name" 
                    required
                    placeholder="Votre nom"
                  >
                </div>
                <div class="col-md-6 mb-3">
                  <label for="email" class="form-label">Email *</label>
                  <input 
                    v-model="form.email"
                    type="email" 
                    class="form-control" 
                    id="email" 
                    required
                    placeholder="votre@email.com"
                  >
                </div>
              </div>

              <div class="mb-3">
                <label for="subject" class="form-label">Sujet</label>
                <input 
                  v-model="form.subject"
                  type="text" 
                  class="form-control" 
                  id="subject" 
                  placeholder="Sujet de votre message"
                >
              </div>

              <div class="mb-4">
                <label for="message" class="form-label">Message *</label>
                <textarea 
                  v-model="form.message"
                  class="form-control" 
                  id="message" 
                  rows="6"
                  placeholder="Votre message..."
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                class="btn btn-gold btn-lg w-100" 
                :disabled="isSubmitting"
              >
                <span v-if="isSubmitting">
                  <i class="fas fa-spinner fa-spin me-2"></i>Envoi en cours...
                </span>
                <span v-else>
                  <i class="fas fa-paper-plane me-2"></i>Envoyer le message
                </span>
              </button>
            </form>

            <!-- Messages d'alerte -->
            <div v-if="successMessage" class="alert alert-success mt-3">
              <i class="fas fa-check-circle me-2"></i>{{ successMessage }}
            </div>

            <div v-if="errorMessage" class="alert alert-danger mt-3">
              <i class="fas fa-exclamation-circle me-2"></i>{{ errorMessage }}
            </div>
          </div>
        </div>
      </div>

      <!-- Informations de contact -->
      <div class="row mt-5">
        <div class="col-12">
          <div class="contact-info-section">
            <h3 class="text-center mb-4">📞 Nos coordonnées</h3>
            <div class="row justify-content-center">
              <div class="col-md-4 mb-4" v-scroll-animate>
                <div class="contact-info-card text-center">
                  <div class="contact-icon">
                    <i class="fas fa-map-marker-alt"></i>
                  </div>
                  <h4 class="text-gold">Adresse</h4>
                  <p class="text-muted">Avenue Habib Bourguiba<br>Tunis, Tunisia</p>
                </div>
              </div>
              <div class="col-md-4 mb-4" v-scroll-animate>
                <div class="contact-info-card text-center">
                  <div class="contact-icon">
                    <i class="fas fa-phone"></i>
                  </div>
                  <h4 class="text-gold">Téléphone</h4>
                  <p class="text-muted">+216 12 345 678</p>
                  <small class="text-muted">Lun-Dim: 7h-22h</small>
                </div>
              </div>
              <div class="col-md-4 mb-4" v-scroll-animate>
                <div class="contact-info-card text-center">
                  <div class="contact-icon">
                    <i class="fas fa-envelope"></i>
                  </div>
                  <h4 class="text-gold">Email</h4>
                  <p class="text-muted">contact@cafetime.tn</p>
                  <small class="text-muted">Réponse sous 24h</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Carte de localisation -->
      <div class="row mt-5">
        <div class="col-12">
          <div class="map-section">
            <h3 class="text-center mb-4">📍 Nous trouver</h3>
            <div class="map-placeholder">
              <div class="map-content">
                <i class="fas fa-map-marked-alt map-icon"></i>
                <p class="mt-3">Avenue Habib Bourguiba, Tunis</p>
                <small class="text-muted">Au cœur de la ville, facile d'accès</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <FooterSection />
  </div>
</template>

<script>
import FooterSection from '../components/footer.vue'

export default {
  
  name: "ContactPage",
  components: {
    FooterSection
  },
  data() {
    return {
      form: { 
        name: "", 
        email: "", 
        subject: "",
        message: "" 
      },
      isSubmitting: false,
      successMessage: "",
      errorMessage: ""
    };
  },
  methods: {
    async sendMessage() {
      // Validation
      if (!this.form.name || !this.form.email || !this.form.message) {
        this.errorMessage = "Veuillez remplir tous les champs obligatoires (*)";
        this.clearMessageAfterDelay();
        return;
      }

      // Validation email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.form.email)) {
        this.errorMessage = "Veuillez entrer une adresse email valide";
        this.clearMessageAfterDelay();
        return;
      }

      this.isSubmitting = true;
      this.errorMessage = "";

      try {
        // Simulation d'envoi
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        console.log("Message envoyé:", this.form);
        
        this.successMessage = "✅ Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.";
        
        // Réinitialisation du formulaire
        this.form = { 
          name: "", 
          email: "", 
          subject: "",
          message: "" 
        };

        this.clearMessageAfterDelay();
        
      } catch (error) {
        this.errorMessage = "❌ Une erreur est survenue lors de l'envoi. Veuillez réessayer.";
        this.clearMessageAfterDelay();
      } finally {
        this.isSubmitting = false;
      }
    },

    clearMessageAfterDelay() {
      setTimeout(() => { 
        this.successMessage = "";
        this.errorMessage = "";
      }, 5000);
    }
  }
};
</script>

<style scoped>
.contact-page {
  min-height: 100vh;
  background: var(--dark-bg);
  padding-top: 80px;
}

.contact-header {
  padding: 2rem 0;
}

.contact-card {
  background: var(--dark-card);
  padding: 2.5rem;
  border-radius: 15px;
  border: 2px solid var(--gold-primary);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.contact-form {
  margin-top: 1.5rem;
}

.contact-info-section {
  background: var(--dark-card);
  padding: 3rem 2rem;
  border-radius: 15px;
  border: 1px solid var(--dark-border);
}

.contact-info-card {
  padding: 2rem 1rem;
  height: 100%;
  transition: all 0.3s ease;
}

.contact-info-card:hover {
  transform: translateY(-5px);
}

.contact-icon {
  font-size: 2.5rem;
  color: var(--gold-primary);
  margin-bottom: 1rem;
}

.contact-info-card h4 {
  margin-bottom: 1rem;
  font-family: 'Cormorant Garamond', serif;
}

.map-section {
  background: var(--dark-card);
  padding: 2rem;
  border-radius: 15px;
  border: 1px solid var(--dark-border);
}

.map-placeholder {
  background: var(--dark-bg);
  border: 2px dashed var(--gold-primary);
  border-radius: 10px;
  padding: 4rem 2rem;
  text-align: center;
  min-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.map-icon {
  font-size: 3rem;
  color: var(--gold-primary);
}

.map-content p {
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
}

.alert {
  border: none;
  border-radius: 10px;
  padding: 1rem 1.5rem;
  border-left: 4px solid;
}

.alert-success {
  background: rgba(40, 167, 69, 0.1);
  color: #28a745;
  border-left-color: #28a745;
}

.alert-danger {
  background: rgba(220, 53, 69, 0.1);
  color: #dc3545;
  border-left-color: #dc3545;
}

.form-label {
  color: var(--gold-primary);
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.form-control {
  background: var(--dark-bg);
  border: 1px solid var(--dark-border);
  color: var(--text-light);
  border-radius: 8px;
  padding: 12px 16px;
  transition: all 0.3s ease;
}

.form-control:focus {
  background: var(--dark-bg);
  border-color: var(--gold-primary);
  color: var(--text-light);
  box-shadow: 0 0 0 0.2rem rgba(209, 184, 122, 0.25);
}

.form-control::placeholder {
  color: var(--text-muted);
}

.btn-gold:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .contact-page {
    padding-top: 70px;
  }
  
  .contact-card {
    padding: 1.5rem;
    margin: 0 0.5rem;
  }
  
  .contact-info-section {
    padding: 2rem 1rem;
  }
  
  .contact-info-card {
    padding: 1.5rem 1rem;
    margin-bottom: 1rem;
  }
  
  .map-section {
    padding: 1.5rem;
  }
  
  .map-placeholder {
    padding: 3rem 1rem;
  }
}

@media (max-width: 576px) {
  .contact-header {
    padding: 1rem 0;
  }
  
  .contact-card {
    padding: 1.5rem 1rem;
  }
  
  .contact-info-card {
    padding: 1rem;
  }
}
</style>
