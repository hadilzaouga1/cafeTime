<template>
  <nav class="navbar">
    <div class="navbar-container">
      <!-- LOGO -->
      <router-link to="/" class="navbar-brand">
        <img src="../assets/logo.jpg" alt="CaféTime Logo" class="navbar-logo" />
        <span>CaféTime</span>
      </router-link>
      <!-- MENU DESKTOP -->
      <ul class="navbar-nav" :class="{ 'mobile-open': isMenuOpen }">
        <li class="nav-item">
          <router-link to="/" class="nav-link" @click="closeMenu">Accueil</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/menu" class="nav-link" @click="closeMenu">Menu</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/reservation" class="nav-link" @click="closeMenu">Réservation</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/contact" class="nav-link" @click="closeMenu">Contact</router-link>
        </li>
        <li class="nav-item">
          <button @click="openCart" class="nav-cart-btn">
            🛒 Panier
          </button>
        </li>
      </ul>

      <!-- TOGGLER MOBILE -->
      <button class="navbar-toggler" @click="toggleMenu" aria-label="Menu">
        ☰
      </button>
    </div>
  </nav>
</template>

<script>
export default {
  name: "NavBar",
  data() {
    return {
      isMenuOpen: false
    };
  },
  methods: {
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen;
      document.body.style.overflow = this.isMenuOpen ? "hidden" : "auto";
    },
    
    closeMenu() {
      this.isMenuOpen = false;
      document.body.style.overflow = "auto";
    },
    
    openCart() {
      if (window.openCart) window.openCart();
    }
  }
};
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  background: rgba(14, 14, 14, 0.98);
  backdrop-filter: blur(15px);
  border-bottom: 2px solid var(--gold-primary);
  z-index: 1000;
  padding: 0.8rem 0;
}

.navbar-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* Logo  */
.navbar-brand {
  display: flex;
  align-items: center;
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--gold-primary);
  text-decoration: none;
  z-index: 1001;
}

.navbar-logo {
  height: 45px;
  width: 45px;
  border-radius: 10px;
  margin-right: 12px;
  object-fit: cover;
}

/* MENU DESKTOP */
.navbar-nav {
  display: flex;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 0.5rem;
}

.nav-item {
  position: relative;
}

.nav-link {
  color: var(--text-light);
  font-weight: 500;
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  text-decoration: none;
  display: block;
  cursor: pointer;
}

.nav-link:hover,
.nav-link.router-link-active {
  background: rgba(209, 184, 122, 0.15);
  color: var(--gold-primary);
  transform: translateY(-1px);
}

.nav-cart-btn {
  display: flex;
  align-items: center;
  padding: 0.6rem 1.2rem;
  border: 2px solid var(--gold-primary);
  background: transparent;
  color: var(--gold-primary);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
  text-decoration: none;
}

.nav-cart-btn:hover {
  background: var(--gold-primary);
  color: var(--dark-bg);
  transform: translateY(-1px);
}

.navbar-toggler {
  display: none;
  background: none;
  border: 2px solid var(--gold-primary);
  color: var(--gold-primary);
  padding: 0.5rem;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1.2rem;
  z-index: 1001;
}

@media (max-width: 1024px) {
  .navbar-container {
    padding: 0 0.75rem;
  }
  
  .nav-link {
    padding: 0.5rem 1rem;
    font-size: 0.95rem;
  }
}

@media (max-width: 768px) {
  .navbar {
    padding: 0.6rem 0;
  }
  
  .navbar-container {
    padding: 0 0.75rem;
  }
  
  .navbar-toggler {
    display: block;
  }

  .navbar-nav {
    position: fixed;
    top: 100%;
    left: 0;
    right: 0;
    background: rgba(14, 14, 14, 0.98);
    backdrop-filter: blur(20px);
    flex-direction: column;
    padding: 2rem 1rem;
    border-top: 1px solid var(--dark-border);
    border-bottom: 2px solid var(--gold-primary);
    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    opacity: 0;
    visibility: hidden;
    transform: translateY(-20px);
    transition: all 0.3s ease;
    gap: 0.5rem;
    z-index: 1001;
  }

  .navbar-nav.mobile-open {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  .nav-item {
    width: 100%;
  }

  .nav-link {
    padding: 1.2rem 1.5rem;
    border-radius: 8px;
    margin: 0.3rem 0;
    text-align: center;
    width: 100%;
    font-size: 1.1rem;
    border: 1px solid transparent;
    justify-content: center;
  }

  .nav-link:hover,
  .nav-link.router-link-active {
    background: rgba(209, 184, 122, 0.2);
    border-color: var(--gold-primary);
  }

  .nav-cart-btn {
    margin-top: 1rem;
    width: 100%;
    padding: 1rem;
    justify-content: center;
    font-size: 1.1rem;
  }
}

@media (max-width: 480px) {
  .navbar {
    padding: 0.5rem 0;
  }
  
  .navbar-container {
    padding: 0 0.5rem;
  }
  
  .navbar-brand {
    font-size: 1.5rem;
  }
  
  .navbar-logo {
    height: 35px;
    width: 35px;
    margin-right: 8px;
  }
  
  .navbar-nav {
    padding: 1.5rem 0.5rem;
  }
  
  .nav-link {
    padding: 1rem 1rem;
    font-size: 1rem;
  }
}

@media (max-width: 360px) {
  .navbar-brand {
    font-size: 1.3rem;
  }
  
  .navbar-logo {
    height: 30px;
    width: 30px;
  }
  
  .navbar-toggler {
    padding: 0.4rem;
    font-size: 1rem;
  }
}

@supports(padding: max(0px)) {
  .navbar-container {
    padding-left: max(1rem, env(safe-area-inset-left));
    padding-right: max(1rem, env(safe-area-inset-right));
  }
  
  @media (max-width: 768px) {
    .navbar-container {
      padding-left: max(0.75rem, env(safe-area-inset-left));
      padding-right: max(0.75rem, env(safe-area-inset-right));
    }
    
    .navbar-nav {
      padding-left: max(0.75rem, env(safe-area-inset-left));
      padding-right: max(0.75rem, env(safe-area-inset-right));
    }
  }
}
</style>