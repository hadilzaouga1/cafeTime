import { computed } from 'vue'
import { useStore } from 'vuex'

export function useCart() {
  const store = useStore()
  const cartItems = computed(() => store.getters.cartItems)
  const cartTotal = computed(() => store.getters.cartTotal)
  const cartItemCount = computed(() => store.getters.cartItemCount)
  const addToCart = (item) => {
    store.dispatch('addToCart', item)
  }
  
  const removeFromCart = (cartId) => {
    store.dispatch('removeFromCart', cartId)
  }
  
  const updateQuantity = (cartId, quantity) => {
    if (quantity < 1) {
      removeFromCart(cartId)
    } else {
      store.dispatch('updateCartQuantity', { cartId, quantity })
    }
  }
  
  return {
    cartItems,
    cartTotal,
    cartItemCount,
    addToCart,
    removeFromCart,
    updateQuantity
  }
}