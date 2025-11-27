<template>
  <div class="home">
    <section class="hero-section">
      <div class="container">
        <div class="row align-items-center min-vh-100">
          <div class="col-12 col-lg-6 order-2 order-lg-1" v-scroll-animate>
            <img src="../assets/logo.jpg" alt="CaféTime" class="logo-center" height="180" width="180">
            <div class="hero-content">
              <h1 class="hero-title">CaféTime</h1>
              <p class="hero-subtitle">Un moment d'élégance – Gold Soft Taste ✨<br>Découvrez l'art du café dans une ambiance raffinée</p>
              <div class="hero-buttons">
                <button @click="navigateToMenu" class="btn btn-gold">
                  <i class="bi bi-menu-button me-2"></i>Voir le Menu
                </button>
                <button @click="navigateToReservation" class="btn btn-outline-gold">
                  <i class="bi bi-calendar-check me-2"></i>Réserver une Table
                </button>
              </div>
            </div>
          </div>
          <div class="col-12 col-lg-6 order-1 order-lg-2" v-scroll-animate>
            <div class="hero-image">
              <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop" 
                   alt="Café élégant" class="img-fluid rounded">
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section Spécialités -->
    <section class="specialties-section">
      <div class="container">
        <div class="text-center mb-5" v-scroll-animate>
          <h2>Nos Spécialités</h2>
          <p class="text-muted">Découvrez ce qui fait notre unicité</p>
        </div>
        <div class="row justify-content-center">
          <div class="col-12 col-sm-6 col-lg-4 mb-4" v-for="specialty in specialties" :key="specialty.id" v-scroll-animate>
            <div class="card gold-card specialty-card">
              <div class="specialty-icon">{{ specialty.icon }}</div>
              <h4 class="text-gold">{{ specialty.name }}</h4>
              <p class="text-muted">{{ specialty.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section Philosophie -->
    <section class="section">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-12 col-lg-6 mb-4 mb-lg-0" v-scroll-animate>
            <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop" 
                 alt="Notre café" class="img-fluid rounded">
          </div>
          <div class="col-12 col-lg-6" v-scroll-animate>
            <h2>Notre Philosophie</h2>
            <p class="text-muted mb-4">
              Chez CaféTime, nous croyons que chaque tasse de café raconte une histoire. 
              Nous sélectionnons soigneusement nos grains et maîtrisons chaque étape de préparation 
              pour vous offrir une expérience sensorielle exceptionnelle.
            </p>
            <div class="row">
              <div class="col-6">
                <div class="text-center">
                  <h3 class="text-gold">30+</h3>
                  <p class="text-muted">Produits Uniques</p>
                </div>
              </div>
              <div class="col-6">
                <div class="text-center">
                  <h3 class="text-gold">100%</h3>
                  <p class="text-muted">Artisanal</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <FooterSection />
  </div>
</template>

<script>
import FooterSection from '../components/footer.vue'

export default {
  name: 'AccueilPage',
  components: {
    FooterSection
  },
  data() {
    return {
      specialties: [
        { id: 1, icon: '☕', name: 'Cafés Signature', description: 'Des créations uniques mélangeant traditions et innovations caféinées' },
        { id: 2, icon: '🍰', name: 'Pâtisseries Maison', description: 'Des douceurs artisanales préparées quotidiennement avec passion' },
        { id: 3, icon: '✨', name: 'Ambiance Élégante', description: 'Un cadre raffiné et chaleureux pour vos moments précieux' }
      ]
    }
  },
  methods: {
    navigateToMenu() {
      this.$router.push('/menu');
    },
    navigateToReservation() {
      this.$router.push('/reservation');
    }
  },
  mounted() {
    const heroContent = this.$el.querySelector('.hero-content');
    if (heroContent) {
      heroContent.style.position = 'relative';
      heroContent.style.marginTop = '2.5rem';
    }
  }
}
</script>

<style scoped>
.home {
  min-height: 100vh;
  background: var(--dark-bg);
}

.hero-section {
  padding-top: 100px;
  min-height: calc(100vh - 100px);
  background: linear-gradient(135deg, var(--dark-bg) 0%, #2a2a2a 100%);
  display: flex;
  align-items: center;
}

.hero-content {
  text-align: center;
  padding: 2rem 0;
}

.hero-title {
  font-size: 4rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: var(--gold-primary);
  font-family: 'Cormorant Garamond', serif;
}

.hero-subtitle {
  font-size: 1.3rem;
  color: var(--text-muted);
  margin-bottom: 2.5rem;
  line-height: 1.6;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.hero-image img {
  border-radius: 15px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

.logo-center {
  display: block;
  margin: 0 auto 2rem;
  border-radius: 20%;
  box-shadow: 0 10px 30px rgba(209, 184, 122, 0.3);
  border: 3px solid var(--gold-primary);
}

.specialties-section {
  background: var(--dark-card);
  padding: 5rem 0;
}

.specialty-card {
  text-align: center;
  padding: 2rem 1rem;
  height: 100%;
  transition: all 0.3s ease;
}

.specialty-card:hover {
  transform: translateY(-10px);
}

.specialty-icon {
  font-size: 3.5rem;
  margin-bottom: 1rem;
}

.section {
  padding: 5rem 0;
}

@media (max-width: 768px) {
  .hero-section {
    padding-top: 90px;
    min-height: calc(100vh - 90px);
  }
  
  .hero-title {
    font-size: 2.8rem !important;
  }
  
  .hero-subtitle {
    font-size: 1.1rem !important;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .hero-buttons .btn {
    width: 100%;
    max-width: 280px;
    margin: 0.5rem 0;
  }
  
  .logo-center {
    height: 140px;
    width: 140px;
    margin-bottom: 1.5rem;
  }
  
  .specialties-section,
  .section {
    padding: 3rem 0;
  }
}

@media (max-width: 576px) {
  .hero-title {
    font-size: 2.2rem !important;
  }
  
  .hero-content {
    padding: 1rem 0;
  }
  
  .specialty-card {
    padding: 1.5rem 1rem;
  }
  
  .specialty-icon {
    font-size: 2.5rem;
  }
}
</style>