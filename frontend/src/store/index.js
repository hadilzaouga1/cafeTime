import { createStore } from 'vuex'

export default createStore({
  state: {
    cart: [],
    user: null,
    menu: [],
    isLoading: false
  },
  
  mutations: {
    ADD_TO_CART(state, item) {
      const existingItem = state.cart.find(cartItem => cartItem.id === item.id)
      if (existingItem) {
        existingItem.quantity += item.quantity || 1
      } else {
        state.cart.push({
          ...item,
          quantity: item.quantity || 1,
          cartId: Date.now()
        })
      }
      localStorage.setItem('cafetime_cart', JSON.stringify(state.cart))
    },
    
    REMOVE_FROM_CART(state, cartId) {
      state.cart = state.cart.filter(item => item.cartId !== cartId)
      localStorage.setItem('cafetime_cart', JSON.stringify(state.cart))
    },
    
    UPDATE_CART_QUANTITY(state, { cartId, quantity }) {
      const item = state.cart.find(item => item.cartId === cartId)
      if (item) {
        item.quantity = quantity
        localStorage.setItem('cafetime_cart', JSON.stringify(state.cart))
      }
    },
    
    SET_CART(state, cart) {
      state.cart = cart
    },
    
    SET_MENU(state, menu) {
      state.menu = menu
    },
    
    SET_LOADING(state, isLoading) {
      state.isLoading = isLoading
    }
  },
  
  actions: {
    addToCart({ commit }, item) {
      commit('ADD_TO_CART', item)
    },
    
    removeFromCart({ commit }, cartId) {
      commit('REMOVE_FROM_CART', cartId)
    },
    
    updateCartQuantity({ commit }, payload) {
      commit('UPDATE_CART_QUANTITY', payload)
    },
    
    loadCartFromStorage({ commit }) {
      const cart = JSON.parse(localStorage.getItem('cafetime_cart') || '[]')
      commit('SET_CART', cart)
    }
  },
  
  getters: {
    cartItems: state => state.cart,
    cartTotal: state => state.cart.reduce((total, item) => total + (item.price * item.quantity), 0),
    cartItemCount: state => state.cart.reduce((count, item) => count + item.quantity, 0),
    menuItems: state => state.menu,
    isLoading: state => state.isLoading
  }
})