<template>
  <div class="cart-sidebar" :class="{ 'open': isOpen }">
    <div class="cart-header">
      <h4>🛒 Votre Panier</h4>
      <button @click="closeCart" class="close-btn" aria-label="Fermer le panier">
        ✕
      </button>
    </div>
    <div class="cart-content">
      <div v-if="cartItems.length === 0" class="empty-cart">
        <div style="font-size: 3rem; margin-bottom: 1rem;">🛒</div>
        <p>Votre panier est vide</p>
        <button @click="closeCart" class="btn btn-gold">Continuer vos achats</button>
      </div>

      <div v-else>
        <div class="cart-items">
          <div v-for="item in cartItems" :key="item.cartId" class="cart-item">
            <img :src="getImageUrl(item)" :alt="item.name" class="item-image" @error="handleImageError">
            <div class="item-details">
              <h6>{{ item.name }}</h6>
              <p class="item-category">{{ item.category }}</p>
              <p class="item-price">{{ item.price.toFixed(2) }} TND</p>
              <div class="quantity-controls">
                <button @click="decreaseQuantity(item)" class="qty-btn">-</button>
                <span class="quantity">{{ item.quantity }}</span>
                <button @click="increaseQuantity(item)" class="qty-btn">+</button>
              </div>
            </div>
            <button @click="removeItem(item.cartId)" class="remove-btn" aria-label="Supprimer l'article">
              🗑️
            </button>
          </div>
        </div>

        <div class="cart-summary">
          <div class="total">
            <strong>Total: {{ totalPrice.toFixed(2) }} TND</strong>
          </div>
          <button @click="proceedToCheckout" class="btn btn-gold btn-block">
            📅 Finaliser la réservation
          </button>
          <button @click="continueShopping" class="btn btn-outline-gold btn-block mt-2">
            🛍️ Continuer les achats
          </button>
        </div>
      </div>
    </div>
  </div>

  <div v-if="isOpen" class="cart-overlay" @click="closeCart"></div>
</template>

<script>
export default {
  name: 'CartSidebar',
  props: {
    isOpen: Boolean
  },
  data() {
    return {
      cartItems: []
    }
  },
  computed: {
    totalPrice() {
      return this.cartItems.reduce((total, item) => {
        return total + (item.price * item.quantity)
      }, 0)
    }
  },
  watch: {
    isOpen(newVal) {
      if (newVal) {
        this.loadCartItems()
      }
    }
  },
  methods: {
    loadCartItems() {
      try {
        const cart = localStorage.getItem('cafetime_cart')
        this.cartItems = cart ? JSON.parse(cart) : []
        console.log('🛒 Panier chargé:', this.cartItems.length, 'articles')
        
        // Mise à jour du panier
        this.emitCartUpdate()
      } catch (error) {
        console.error('❌ Erreur chargement panier:', error)
        this.cartItems = []
      }
    },

    getImageUrl(item) {
      return item.image || 'https://images.unsplash.com/photo-1559715745-e1b33a271c8f?w=400&h=300&fit=crop'
    },

    handleImageError(event) {
      event.target.src = 'https://images.unsplash.com/photo-1559715745-e1b33a271c8f?w=400&h=300&fit=crop'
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
      const cartCount = this.cartItems.reduce((sum, item) => sum + item.quantity, 0)
      window.dispatchEvent(new CustomEvent('cartUpdated', {
        detail: { count: cartCount }
      }))
      
      // Mettre à jour le navbar 
      if (window.updateNavbarCartCount) {
        window.updateNavbarCartCount(cartCount)
      }
      
      console.log('📢 Événement cartUpdated émis:', cartCount)
    },

    proceedToCheckout() {
      if (this.cartItems.length === 0) {
        alert('Votre panier est vide !')
        return
      }
      this.closeCart()
      this.$router.push('/reservation')
    },

    continueShopping() {
      this.closeCart()
    },

    closeCart() {
      this.$emit('close')
    }
  },

  mounted() {
    console.log('🚀 Cart monté - initialisation');
    
    // Écouter les événements d'ouverture du panier
    window.addEventListener('openCartGlobal', () => {
      console.log('📢 Événement openCartGlobal reçu');
      if (typeof this.$emit === 'function') {
        this.$emit('open-cart-request');
      }
    });

    // Écouter les produits ajoutés au panier
    window.addEventListener('productAddedToCart', (event) => {
      console.log('📦 Produit ajouté détecté:', event.detail);
      this.loadCartItems();
      // Ouvrir automatiquement le panier quand un produit est ajouté
      if (typeof this.$emit === 'function') {
        this.$emit('open-cart-request');
      }
    });
    this.loadCartItems();
  },

  beforeUnmount() {
    // Nettoyer les écouteurs
    window.removeEventListener('openCartGlobal', () => {});
    window.removeEventListener('productAddedToCart', () => {});
  }
}
</script>

<style scoped>
.cart-sidebar {
  position: fixed;
  top: 0;
  right: -400px;
  width: 380px;
  height: 100vh;
  background: #1a1a1a;
  border-left: 2px solid #D1B87A;
  z-index: 1001;
  transition: right 0.3s ease;
  display: flex;
  flex-direction: column;
}

.cart-sidebar.open {
  right: 0;
}
.cart-header {
  padding: 1.5rem;
  border-bottom: 1px solid #333;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #0E0E0E;
}

.cart-header h4 {
  color: #D1B87A;
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  color: #D1B87A;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 50%;
  transition: background-color 0.3s ease;
}

.close-btn:hover {
  background: rgba(209, 184, 122, 0.1);
}

.cart-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.empty-cart {
  text-align: center;
  padding: 3rem 1rem;
  color: #999;
}

.cart-items {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
}

.cart-item {
  display: flex;
  align-items: center;
  padding: 1rem;
  margin-bottom: 1rem;
  background: #0E0E0E;
  border-radius: 10px;
  border: 1px solid #333;
  transition: all 0.3s ease;
}

.cart-item:hover {
  border-color: #D1B87A;
  transform: translateY(-2px);
}

.item-image {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
  margin-right: 1rem;
}

.item-details {
  flex: 1;
}

.item-details h6 {
  color: #F3F3F3;
  margin-bottom: 0.3rem;
  font-size: 0.9rem;
}

.item-category {
  color: #999;
  font-size: 0.8rem;
  margin-bottom: 0.3rem;
}

.item-price {
  color: #D1B87A;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.qty-btn {
  width: 25px;
  height: 25px;
  border: 1px solid #D1B87A;
  background: transparent;
  color: #D1B87A;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 0.8rem;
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

.remove-btn {
  background: none;
  border: none;
  color: #ff6b6b;
  cursor: pointer;
  padding: 0.5rem;
  font-size: 1.2rem;
  transition: all 0.3s ease;
  border-radius: 50%;
}

.remove-btn:hover {
  background: rgba(255, 107, 107, 0.1);
  transform: scale(1.1);
}

.cart-summary {
  padding: 1.5rem;
  border-top: 1px solid #333;
  background: #0E0E0E;
}

.total {
  color: #D1B87A;
  font-size: 1.2rem;
  text-align: center;
  margin-bottom: 1rem;
}

.btn-block {
  width: 100%;
}

.mt-2 {
  margin-top: 0.5rem;
}

.cart-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  z-index: 1000;
}

/* RESPONSIVE */
@media (max-width: 480px) {
  .cart-sidebar {
    width: 100%;
    right: -100%;
  }
  
  .cart-header {
    padding: 1rem;
  }
  
  .cart-items {
    padding: 0.5rem;
  }
  
  .cart-item {
    padding: 0.75rem;
  }
  
  .item-image {
    width: 50px;
    height: 50px;
  }
}

/* Animation d'ajout */
@keyframes itemAdded {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}

.cart-item.added {
  animation: itemAdded 0.3s ease;
}
</style>