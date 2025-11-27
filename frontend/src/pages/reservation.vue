<template>
  <div class="reservation-page">
    <div class="container mt-5 pt-5">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <h1 class="text-center title">Réservation</h1>
          <p class="text-center section-text">
            Réservez votre table pour une expérience CaféTime inoubliable
          </p>

          <!-- Résumé du panier -->
          <transition name="fade">
            <div v-if="cartItems.length > 0" class="cart-summary mb-4">
              <div class="reservation-card">
                <div class="d-flex justify-content-between align-items-center mb-3">
                  <h4 class="text-gold mb-0">📦 Votre Commande</h4>
                  <button @click="openCart" class="btn btn-outline-gold btn-sm">
                    Modifier le panier
                  </button>
                </div>
                
                <div class="cart-items-list">
                  <div v-for="item in cartItems" :key="item.cartId" class="cart-item-summary">
                    <div class="item-info">
                      <span class="item-name">{{ item.quantity }}x {{ item.name }}</span>
                      <span class="item-category">{{ item.category }}</span>
                    </div>
                    <div class="item-controls">
                      <div class="quantity-controls">
                        <button @click="decreaseQuantity(item)" class="qty-btn">-</button>
                        <span class="quantity">{{ item.quantity }}</span>
                        <button @click="increaseQuantity(item)" class="qty-btn">+</button>
                      </div>
                      <span class="item-price">{{ (item.price * item.quantity).toFixed(2) }} TND</span>
                      <button @click="removeItem(item.cartId)" class="remove-btn" title="Supprimer">
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
                
                <div class="total-summary">
                  <strong>Total: {{ totalPrice.toFixed(2) }} TND</strong>
                </div>
              </div>
            </div>
          </transition>

          <!-- Message panier vide -->
          <transition name="fade">
            <div v-if="cartItems.length === 0" class="empty-cart-message mb-4">
              <div class="reservation-card text-center">
                <div style="font-size: 3rem; margin-bottom: 1rem;">🛒</div>
                <h4 class="text-gold">Votre panier est vide</h4>
                <p class="text-muted mb-3">Ajoutez des articles depuis notre menu délicieux</p>
                <button @click="goToMenu" class="btn btn-gold">
                  📋 Voir le Menu
                </button>
              </div>
            </div>
          </transition>

          <!-- Formulaire de réservation -->
          <div class="reservation-card mt-4">
            <form @submit.prevent="submitReservation" class="reservation-form">
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label for="name" class="form-label">Nom complet *</label>
                  <input 
                    v-model="reservation.name"
                    type="text" 
                    class="form-control" 
                    id="name" 
                    required
                    placeholder="Votre nom"
                  >
                </div>
                <div class="col-md-6 mb-3">
                  <label for="phone" class="form-label">Téléphone *</label>
                  <input 
                    v-model="reservation.phone"
                    type="tel" 
                    class="form-control" 
                    id="phone" 
                    required
                    placeholder="+216 XX XXX XXX"
                  >
                </div>
              </div>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <label for="date" class="form-label">Date *</label>
                  <input 
                    v-model="reservation.date"
                    type="date" 
                    class="form-control" 
                    id="date" 
                    required
                    :min="minDate"
                  >
                </div>
                <div class="col-md-6 mb-3">
                  <label for="time" class="form-label">Heure *</label>
                  <input 
                    v-model="reservation.time"
                    type="time" 
                    class="form-control" 
                    id="time" 
                    required
                    min="07:00"
                    max="22:00"
                  >
                </div>
              </div>

              <div class="mb-3">
                <label for="people" class="form-label">Nombre de personnes *</label>
                <select 
                  v-model="reservation.people"
                  class="form-control" 
                  id="people" 
                  required
                >
                  <option value="">Sélectionnez...</option>
                  <option v-for="n in 8" :key="n" :value="n">
                    {{ n }} {{ n === 1 ? 'personne' : 'personnes' }}
                  </option>
                  <option value="8+">8+ personnes</option>
                </select>
              </div>

              <div class="mb-4">
                <label for="note" class="form-label">Demandes spéciales</label>
                <textarea 
                  v-model="reservation.note"
                  class="form-control" 
                  id="note" 
                  rows="3"
                  placeholder="Allergies, anniversaire, etc..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                class="btn btn-gold btn-lg w-100" 
                :disabled="isSubmitting || (cartItems.length === 0 && !reservation.name)"
              >
                <span v-if="isSubmitting">
                  ⏳ Traitement...
                </span>
                <span v-else>
                  📅 {{ cartItems.length > 0 ? 'Confirmer la réservation et la commande' : 'Confirmer la réservation' }}
                </span>
              </button>
            </form>
          </div>

          <!-- Réservations existantes -->
          <transition name="fade">
            <div class="existing-reservations mt-5" v-if="existingReservations.length > 0">
              <h3 class="text-center mb-4">Vos réservations</h3>
              <div class="reservation-list">
                <transition-group name="list" tag="div">
                  <div v-for="res in existingReservations" :key="res.id" class="reservation-item">
                    <div class="reservation-info">
                      <h5>{{ res.name }}</h5>
                      <p>📅 {{ formatDate(res.date) }} à {{ res.time }}</p>
                      <p>👥 {{ res.people }} {{ res.people === 1 ? 'personne' : 'personnes' }}</p>
                      <p v-if="res.note">📝 {{ res.note }}</p>
                      
                      <div v-if="res.cartItems && res.cartItems.length > 0" class="order-summary">
                        <h6 class="text-gold">Commande associée:</h6>
                        <div v-for="item in res.cartItems" :key="item.cartId" class="order-item">
                          {{ item.quantity }}x {{ item.name }} - {{ (item.price * item.quantity).toFixed(2) }} TND
                        </div>
                        <div class="order-total">
                          <strong>Total: {{ (res.totalPrice || calculateOrderTotal(res.cartItems)).toFixed(2) }} TND</strong>
                        </div>
                      </div>
                    </div>
                    <button @click="cancelReservation(res.id)" class="btn btn-outline-danger btn-sm">
                      Annuler
                    </button>
                  </div>
                </transition-group>
              </div>
            </div>
          </transition>
        </div>
      </div>
    </div>
    <FooterSection />
  </div>
</template>

<script>
import FooterSection from '../components/footer.vue'
import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000'

export default {
  name: 'ReservationPage',
  components: {
    FooterSection
  },
  data() {
    return {
      reservation: {
        name: '',
        phone: '',
        date: '',
        time: '',
        people: '',
        note: ''
      },
      cartItems: [],
      existingReservations: [],
      minDate: new Date().toISOString().split('T')[0],
      isSubmitting: false,
      apiAvailable: false
    }
  },
  computed: {
    totalPrice() {
      return this.cartItems.reduce((total, item) => {
        return total + (item.price * item.quantity)
      }, 0)
    }
  },
  async mounted() {
    this.loadCartItems()
    await this.checkAPI()
    await this.loadExistingReservations()
    window.addEventListener('cartUpdated', this.loadCartItems)
  },
  methods: {
    formatDate(dateString) {
      try {
        if (!dateString) return 'N/A'
        return new Date(dateString).toLocaleDateString('fr-FR', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      } catch (error) {
        return dateString
      }
    },
    
    loadCartItems() {
      try {
        this.cartItems = JSON.parse(localStorage.getItem('cafetime_cart') || '[]')
        console.log('🛒 Panier chargé:', this.cartItems.length, 'articles')
      } catch (error) {
        console.error('❌ Erreur chargement panier:', error)
        this.cartItems = []
      }
    },
    
    increaseQuantity(item) {
      item.quantity++
      this.saveCart()
    },

    decreaseQuantity(item) {
      if (item.quantity > 1) {
        item.quantity--
      } else {
        this.removeItem(item.cartId)
        return
      }
      this.saveCart()
    },

    removeItem(cartId) {
      this.cartItems = this.cartItems.filter(item => item.cartId !== cartId)
      this.saveCart()
    },

    saveCart() {
      try {
        localStorage.setItem('cafetime_cart', JSON.stringify(this.cartItems))
        console.log('💾 Panier sauvegardé:', this.cartItems)
        this.emitCartUpdate()
        
      } catch (error) {
        console.error('❌ Erreur sauvegarde panier:', error)
      }
    },

    emitCartUpdate() {
      window.dispatchEvent(new CustomEvent('cartUpdated', {
        detail: { count: this.cartItems.reduce((sum, item) => sum + item.quantity, 0) }
      }))
    },

    openCart() {
      if (window.openCart) {
        window.openCart()
      }
    },

    goToMenu() {
      this.$router.push('/menu')
    },
    
    async checkAPI() {
      try {
        const response = await axios.get('/api/health')
        this.apiAvailable = true
        console.log('✅ API disponible')
      } catch (error) {
        this.apiAvailable = false
        console.warn('⚠️ API non disponible, utilisation du localStorage')
      }
    },

    async submitReservation() {
      // Validation des champs obligatoires
      if (!this.reservation.name || !this.reservation.phone || 
          !this.reservation.date || !this.reservation.time || !this.reservation.people) {
        alert('Veuillez remplir tous les champs obligatoires (*)')
        return
      }

      // Validation du format de téléphone
      const phoneRegex = /^(\+216|216)?\s?[2-9][0-9]{7}$/
      if (!phoneRegex.test(this.reservation.phone.replace(/\s/g, ''))) {
        alert('Veuillez entrer un numéro de téléphone tunisien valide')
        return
      }

      this.isSubmitting = true

      try {
        const reservationData = {
          ...this.reservation,
          cartItems: [...this.cartItems], // Copie du panier
          totalPrice: this.totalPrice,
          status: 'confirmed',
          reservationDate: new Date().toISOString()
        }

        let success = false
        let savedReservation = null

        // Tentative de sauvegarde via API
        if (this.apiAvailable) {
          try {
            console.log('📤 Envoi de la réservation à l\'API...')
            const response = await axios.post('/api/reservations', reservationData)
            
            if (response.data.success) {
              success = true
              savedReservation = response.data.reservation
              console.log('✅ Réservation sauvegardée via API:', savedReservation.id)
            }
          } catch (apiError) {
            console.error('❌ Erreur API, fallback vers localStorage:', apiError)
            this.apiAvailable = false
          }
        }

        // Fallback vers localStorage
        if (!success) {
          savedReservation = this.saveReservationToLocalStorage(reservationData)
          if (savedReservation) {
            success = true
            console.log('✅ Réservation sauvegardée via localStorage:', savedReservation.id)
          }
        }

        if (success) {
          // VIDER le panier après réservation réussie
          if (this.cartItems.length > 0) {
            localStorage.removeItem('cafetime_cart')
            this.cartItems = []
            this.emitCartUpdate()
            
            console.log('🛒 Panier vidé après réservation')
          }
          this.reservation = {
            name: '',
            phone: '',
            date: '',
            time: '',
            people: '',
            note: ''
          }

          // Recharger les réservations existantes
          await this.loadExistingReservations()
          
          // Message de succès
          const successMessage = this.cartItems.length > 0 
            ? '✅ Réservation et commande confirmées ! Nous vous attendons avec impatience.'
            : '✅ Réservation confirmée ! Nous vous attendons avec impatience.'
          
          alert(successMessage)
          
          // Redirection vers l'accueil après succès
          setTimeout(() => {
            this.$router.push('/')
          }, 2000)
          
        } else {
          throw new Error('Impossible de sauvegarder la réservation')
        }
        
      } catch (error) {
        console.error('❌ Erreur réservation:', error)
        alert('❌ Erreur lors de la réservation. Veuillez réessayer.')
      } finally {
        this.isSubmitting = false
      }
    },

    saveReservationToLocalStorage(reservationData) {
      try {
        const reservationWithId = {
          ...reservationData,
          id: Date.now() + Math.floor(Math.random() * 1000), // ID unique
          createdAt: new Date().toISOString()
        }

        const existingReservations = JSON.parse(localStorage.getItem('cafetime_reservations') || '[]')
        existingReservations.unshift(reservationWithId) // Ajouter au début
        localStorage.setItem('cafetime_reservations', JSON.stringify(existingReservations))
        
        console.log('💾 Réservation sauvegardée dans localStorage')
        return reservationWithId
      } catch (error) {
        console.error('❌ Erreur sauvegarde localStorage:', error)
        return null
      }
    },

    async loadExistingReservations() {
      try {
        if (this.apiAvailable) {
          try {
            console.log('📥 Chargement des réservations depuis l\'API...')
            const response = await axios.get('/api/reservations')
            this.existingReservations = response.data
            console.log('✅ Réservations chargées depuis API:', this.existingReservations.length)
            return
          } catch (apiError) {
            console.error('❌ Erreur chargement API, fallback localStorage:', apiError)
            this.apiAvailable = false
          }
        }

        console.log('📥 Chargement des réservations depuis localStorage...')
        const saved = localStorage.getItem('cafetime_reservations')
        this.existingReservations = saved ? JSON.parse(saved) : []
        console.log('✅ Réservations chargées depuis localStorage:', this.existingReservations.length)
        
      } catch (error) {
        console.error('❌ Erreur chargement réservations:', error)
        this.existingReservations = []
      }
    },

    calculateOrderTotal(cartItems) {
      if (!cartItems || !Array.isArray(cartItems)) return 0
      return cartItems.reduce((total, item) => {
        return total + (item.price * item.quantity)
      }, 0)
    },

    async cancelReservation(reservationId) {
      if (confirm('Êtes-vous sûr de vouloir annuler cette réservation ?')) {
        try {
          let success = false
          
          // Annulation via API
          if (this.apiAvailable) {
            try {
              const response = await axios.delete(`/api/reservations/${reservationId}`)
              if (response.data.success) {
                success = true
                console.log('✅ Réservation annulée via API:', reservationId)
              }
            } catch (apiError) {
              console.error('❌ Erreur annulation API, fallback localStorage:', apiError)
              this.apiAvailable = false
            }
          }
          
          // Fallback vers localStorage
          if (!success) {
            const existingReservations = JSON.parse(localStorage.getItem('cafetime_reservations') || '[]')
            const updatedReservations = existingReservations.filter(res => res.id !== reservationId)
            localStorage.setItem('cafetime_reservations', JSON.stringify(updatedReservations))
            this.existingReservations = updatedReservations
            success = true
            console.log('✅ Réservation annulée via localStorage:', reservationId)
          }
          
          if (success) {
            alert('✅ Réservation annulée avec succès.')
            await this.loadExistingReservations()
          } else {
            throw new Error('Impossible d\'annuler la réservation')
          }
          
        } catch (error) {
          console.error('❌ Erreur annulation:', error)
          alert('❌ Erreur lors de l\'annulation de la réservation.')
        }
      }
    }
  },
  
  beforeUnmount() {
    window.removeEventListener('cartUpdated', this.loadCartItems)
  }
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.list-enter-active, .list-leave-active {
  transition: all 0.5s ease;
}
.list-enter-from {
  opacity: 0;
  transform: translateY(-30px);
}
.list-leave-to {
  opacity: 0;
  transform: translateY(30px);
}
.list-move {
  transition: transform 0.5s ease;
}

.reservation-page {
  min-height: 100vh;
  background-color: #0E0E0E;
  color: #F3F3F3;
  padding-bottom: 2rem;
}

.title {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 700;
  font-size: 3rem;
  color: #D1B87A;
  margin-bottom: 1rem;
}

.section-text {
  font-size: 1.1rem;
  opacity: 0.8;
  max-width: 500px;
  margin: 0 auto 2rem;
}

.reservation-card {
  background: #1a1a1a;
  padding: 2rem;
  border-radius: 15px;
  border: 2px solid #D1B87A;
  transition: all 0.3s ease;
}

.reservation-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(209, 184, 122, 0.2);
}

.cart-summary .reservation-card {
  border: 1px solid #333;
  background: rgba(209, 184, 122, 0.05);
}

.cart-summary .reservation-card:hover {
  transform: none;
  box-shadow: none;
}

.cart-items-list {
  margin-bottom: 1.5rem;
}

.cart-item-summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  margin-bottom: 0.8rem;
  background: rgba(14, 14, 14, 0.7);
  border-radius: 10px;
  border: 1px solid #333;
  transition: all 0.3s ease;
}

.cart-item-summary:hover {
  border-color: #D1B87A;
  transform: translateY(-2px);
}

.item-info {
  flex: 1;
}

.item-name {
  display: block;
  font-weight: 600;
  margin-bottom: 0.3rem;
}

.item-category {
  font-size: 0.8rem;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.item-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.qty-btn {
  width: 30px;
  height: 30px;
  border: 1px solid #D1B87A;
  background: transparent;
  color: #D1B87A;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.qty-btn:hover {
  background: #D1B87A;
  color: #0E0E0E;
}

.quantity {
  color: #F3F3F3;
  font-weight: bold;
  min-width: 20px;
  text-align: center;
}

.item-price {
  color: #D1B87A;
  font-weight: bold;
  min-width: 80px;
  text-align: right;
}

.remove-btn {
  background: none;
  border: none;
  color: #ff6b6b;
  cursor: pointer;
  padding: 0.5rem;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  border-radius: 50%;
}

.remove-btn:hover {
  background: rgba(255, 107, 107, 0.1);
  transform: scale(1.1);
}

.total-summary {
  display: flex;
  justify-content: space-between;
  padding-top: 1rem;
  margin-top: 1rem;
  border-top: 2px solid #D1B87A;
  font-size: 1.2rem;
  color: #D1B87A;
}

.empty-cart-message {
  text-align: center;
}

.order-summary {
  margin-top: 1rem;
  padding: 1rem;
  background: rgba(209, 184, 122, 0.1);
  border-radius: 8px;
  border: 1px solid rgba(209, 184, 122, 0.2);
}

.order-item {
  display: flex;
  justify-content: space-between;
  padding: 0.3rem 0;
  font-size: 0.9rem;
  border-bottom: 1px solid rgba(209, 184, 122, 0.1);
}

.order-item:last-child {
  border-bottom: none;
}

.order-total {
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid #D1B87A;
  font-weight: bold;
  color: #D1B87A;
}

.form-label {
  color: #D1B87A;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.form-control {
  background-color: #0E0E0E;
  border: 1px solid #333;
  color: #F3F3F3;
  padding: 12px;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.form-control:focus {
  background-color: #0E0E0E;
  border-color: #D1B87A;
  color: #F3F3F3;
  box-shadow: 0 0 0 0.2rem rgba(209, 184, 122, 0.25);
}

.form-control::placeholder {
  color: #666;
}

.btn-gold {
  background-color: #D1B87A;
  color: #0E0E0E;
  border: none;
  padding: 15px 30px;
  font-weight: 600;
  border-radius: 25px;
  transition: all 0.3s ease;
  cursor: pointer;
}

.btn-gold:hover:not(:disabled) {
  background-color: #B08B2E;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(209, 184, 122, 0.3);
}

.btn-gold:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.btn-outline-gold {
  background: transparent;
  color: #D1B87A;
  border: 2px solid #D1B87A;
  padding: 8px 16px;
  border-radius: 20px;
  transition: all 0.3s ease;
  cursor: pointer;
  font-weight: 600;
}

.btn-outline-gold:hover {
  background: #D1B87A;
  color: #0E0E0E;
  transform: translateY(-2px);
}

.existing-reservations {
  background: #1a1a1a;
  padding: 2rem;
  border-radius: 15px;
  border: 1px solid #333;
}

.reservation-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 1.5rem;
  margin-bottom: 1rem;
  background: #0E0E0E;
  border-radius: 10px;
  border: 1px solid #333;
  transition: all 0.3s ease;
}

.reservation-item:hover {
  border-color: #D1B87A;
  transform: translateY(-2px);
}

.reservation-info {
  flex: 1;
}

.reservation-info h5 {
  color: #D1B87A;
  margin-bottom: 0.5rem;
  font-family: 'Cormorant Garamond', serif;
}

.reservation-info p {
  margin-bottom: 0.3rem;
  opacity: 0.8;
}

.text-gold {
  color: #D1B87A !important;
}

.btn-outline-danger {
  border: 2px solid #ff6b6b;
  color: #ff6b6b;
  background: transparent;
  padding: 8px 20px;
  border-radius: 20px;
  transition: all 0.3s ease;
  cursor: pointer;
  font-weight: 600;
}

.btn-outline-danger:hover {
  background: #ff6b6b;
  color: white;
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .reservation-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  
  .title {
    font-size: 2.2rem;
  }
  
  .cart-item-summary {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  
  .item-controls {
    width: 100%;
    justify-content: space-between;
  }
  
  .btn-outline-danger {
    width: 100%;
    text-align: center;
  }
  
  .reservation-card {
    padding: 1.5rem;
  }
  
  .existing-reservations {
    padding: 1.5rem;
  }
}

@media (max-width: 480px) {
  .reservation-page {
    padding-top: 1rem;
  }
  
  .container.mt-5.pt-5 {
    margin-top: 1rem !important;
    padding-top: 1rem !important;
  }
  
  .title {
    font-size: 1.8rem;
  }
  
  .section-text {
    font-size: 1rem;
  }
  
  .item-controls {
    flex-direction: column;
    gap: 0.8rem;
    align-items: flex-start;
  }
  
  .quantity-controls {
    align-self: flex-start;
  }
}
</style>