<template>
  <div id="app">
    <NavBar @open-cart="openCart" />
    <router-view />
    <Cart 
      :isOpen="isCartOpen" 
      @close="closeCart"
      @open-cart-request="openCart"
    />
    <AIAssistant />
  </div>
</template>

<script>
import NavBar from './components/NavBar.vue'
import Cart from './components/Cart.vue'
import AIAssistant from './components/AIAssistant.vue'

export default {
  name: 'App',
  components: {
    NavBar,
    Cart,
    AIAssistant
  },
  data() {
    return {
      isCartOpen: false
    }
  },
  methods: {
    openCart() {
      console.log(' Ouverture du panier depuis App');
      this.isCartOpen = true;
    },
    closeCart() {
      this.isCartOpen = false;
    }
  },
  mounted() {
    window.openCart = this.openCart.bind(this);
    
    console.log('✅ App montée - fonction openCart exposée');
  },
  beforeUnmount() {
    delete window.openCart;
  }
}
</script>