<template>
  <div class="menu-page">
    <div class="container section">
      <div class="menu-header" v-scroll-animate>
        <h1>Notre Menu Exquis</h1>
        <p class="text-muted">Découvrez nos 27 créations caféinées et gourmandes</p>
      </div>

      <!-- Filtres -->
      <div class="categories-filter">
        <button 
          v-for="category in categories" 
          :key="category"
          @click="setActiveCategory(category)"
          :class="['category-btn', { active: activeCategory === category }]"
        >
          {{ category }}
        </button>
      </div>

      <!-- Recherche -->
      <div class="search-box" v-scroll-animate>
        <input
          v-model="searchTerm"
          type="text"
          class="form-control"
          placeholder="🔍 Rechercher un produit..."
          @input="handleSearch"
        >
      </div>

      <!-- Grille des produits -->
      <div class="menu-grid">
        <div 
          v-for="item in filteredMenu" 
          :key="item.id"
          class="menu-item"
          v-scroll-animate
        >
          <img 
            :src="item.image" 
            :alt="item.name"
            class="menu-item-image"
            @error="handleImageError"
          >
          <div class="menu-item-content">
            <div class="menu-item-category">{{ item.category }}</div>
            <h3 class="menu-item-name">{{ item.name }}</h3>
            <p class="menu-item-description">{{ item.description }}</p>
            <div class="menu-item-price">{{ item.price.toFixed(2) }} TND</div>
            <button 
              @click="addToCart(item)"
              class="btn btn-gold w-100"
            >
              🛒 Ajouter au panier
            </button>
          </div>
        </div>
      </div>

      <!-- Message vide -->
      <div v-if="filteredMenu.length === 0" class="empty-state" v-scroll-animate>
        <h3 class="text-gold">Aucun produit trouvé</h3>
        <p class="text-muted mb-4">Essayez de modifier vos critères de recherche</p>
        <button @click="resetFilters" class="btn btn-outline-gold">
          🔄 Réinitialiser les filtres
        </button>
      </div>
    </div>
      <FooterSection />
  </div>
</template>

<script>
import FooterSection from '../components/footer.vue'
import axios from 'axios';
export default {
  name: 'MenuPage',
  components: {
    FooterSection
  },
  data() {
    return {
      activeCategory: 'Tous',
      searchTerm: '',
      menuItems: [],
      categories: ['Tous', 'Cafés', 'Cafés Tunisiens', 'Boissons', 'Signature', 'Pâtisseries Tunisiennes', 'Pâtisseries Françaises', 'Salés Tunisiens', 'Salés Français'],
      defaultImage: 'https://images.unsplash.com/photo-1559715745-e1b33a271c8f?w=400&h=300&fit=crop'
    }
  },
  computed: {
    filteredMenu() {
      let filtered = this.menuItems;
      
      // Filtre par catégorie
      if (this.activeCategory !== 'Tous') {
        filtered = filtered.filter(item => item.category === this.activeCategory);
      }
      
      // Filtre par recherche
      if (this.searchTerm) {
        const term = this.searchTerm.toLowerCase();
        filtered = filtered.filter(item =>
          item.name.toLowerCase().includes(term) ||
          item.description.toLowerCase().includes(term) ||
          item.category.toLowerCase().includes(term)
        );
      }
      
      return filtered;
    }
  },
  methods: {
     addToCart(item) {
    const cart = JSON.parse(localStorage.getItem('cafetime_cart') || '[]');
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        ...item,
        quantity: 1,
        cartId: Date.now() + Math.random()
      });
    }
    
    localStorage.setItem('cafetime_cart', JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent('cartUpdated', {
      detail: { count: cart.reduce((sum, item) => sum + item.quantity, 0) }
    }));
    
    window.dispatchEvent(new CustomEvent('productAddedToCart', {
      detail: item
    }));
    
    this.showToast(`✅ ${item.name} ajouté au panier !`);
    
    // Ouvrir le panier
    if (window.openCart) {
      setTimeout(() => {
        window.openCart();
      }, 500);
    }
  },
    async loadMenu() {
      try {
        // Charger depuis l'API
        const response = await axios.get('/api/menu');
        this.menuItems = response.data;
        console.log('✅ Menu chargé avec Axios');
      } catch (error) {
        console.log('📁 Chargement du menu local...');
        this.loadLocalMenu();
      }
    },

    loadLocalMenu() {
      // MENU COMPLET AVEC TOUS LES 27 PRODUITS
      this.menuItems = [
        // CAFÉS CLASSIQUES
        {
          "id": 1,
          "name": "Espresso Classico",
          "category": "Cafés",
          "description": "Expresso pur et intense, l'essence du café italien",
          "price": 4.50,
          "image": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=300&fit=crop"
        },
        {
          "id": 2,
          "name": "Cappuccino Crémeux",
          "category": "Cafés",
          "description": "Espresso équilibré avec mousse de lait onctueuse",
          "price": 6.50,
          "image": "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop"
        },
        {
          "id": 3,
          "name": "Latte Artisan",
          "category": "Cafés",
          "description": "Café latte avec un art unique et une texture veloutée",
          "price": 7.00,
          "image": "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&h=300&fit=crop"
        },

        // CAFÉS TUNISIENS
        {
          "id": 4,
          "name": "Café Arabe Traditionnel",
          "category": "Cafés Tunisiens",
          "description": "Café arabe authentique préparé dans une dallah",
          "price": 5.00,
          "image": "https://images.unsplash.com/photo-1670351230643-27f874d17025?q=80&w=400&h=300&fit=crop"
        },
        {
          "id": 5,
          "name": "Café Turc Authentique",
          "category": "Cafés Tunisiens",
          "description": "Préparé à l'ancienne dans une cezve, riche en arômes",
          "price": 4.50,
          "image": "https://plus.unsplash.com/premium_photo-1732818136131-3dcfdaaa6a8e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
          "id": 6,
          "name": "Capucin Tunisien",
          "category": "Cafés Tunisiens",
          "description": "Notre version locale avec une touche d'épices",
          "price": 5.80,
          "image": "https://images.unsplash.com/photo-1747218622335-77b9bb8f76bb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
          "id": 7,
          "name": "Café des Sables",
          "category": "Cafés Tunisiens",
          "description": "Café traditionnel aux notes de cardamome",
          "price": 4.80,
          "image": "https://media.istockphoto.com/id/1271296402/photo/male-hand-preparing-turkish-coffee-in-burning-sand-at-souq-waqif.jpg?s=1024x1024&w=is&k=20&c=OJujxLTVPTQcDLBBhBFf6C62kpluH7h_bdllgd9jJ1U="
        },
        {
          "id": 8,
          "name": "Café Carthage",
          "category": "Cafés Tunisiens",
          "description": "Mélange exclusif aux épices tunisiennes",
          "price": 5.50,
          "image": "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },

        // BOISSONS
        {
          "id": 9,
          "name": "Matcha Latte Cérémonial",
          "category": "Boissons",
          "description": "Matcha premium japonais avec lait bio",
          "price": 8.50,
          "image": "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400&h=300&fit=crop"
        },
        {
          "id": 10,
          "name": "Chocolat Viennois",
          "category": "Boissons",
          "description": "Chocolat belge avec crème fouettée",
          "price": 6.80,
          "image": "https://plus.unsplash.com/premium_photo-1695750678195-beb8ba487094?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },

        // SIGNATURE
        {
          "id": 11,
          "name": "CaféTime Gold Latte",
          "category": "Signature",
          "description": "Notre création exclusive à la feuille d'or",
          "price": 12.00,
          "image": "https://media.istockphoto.com/id/152536009/photo/cup-of-cappuchino.jpg?s=1024x1024&w=is&k=20&c=lf_adGrBWKh2N5lvocBvcLcS4hVfR3Ov8gV86nHEVtM="
        },
        {
          "id": 12,
          "name": "Velours Noir",
          "category": "Signature",
          "description": "Mélange secret de cafés rares et épices",
          "price": 9.50,
          "image": "https://plus.unsplash.com/premium_photo-1723559972702-2659e41dbb5b?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },

        // PÂTISSERIES TUNISIENNES
        {
          "id": 13,
          "name": "Makroud El Jem",
          "category": "Pâtisseries Tunisiennes",
          "description": "Pâtisserie à la pâte de dattes et semoule",
          "price": 3.50,
          "image": "https://media.istockphoto.com/id/545085744/photo/traditional-moroccan-makrout-date-cookies.jpg?s=1024x1024&w=is&k=20&c=JA-O83ootl84kfF1xlSfgvLTRpfQYb6kROYz8_ATtwA="
        },
        {
          "id": 14,
          "name": "Baklawa Assortie",
          "category": "Pâtisseries Tunisiennes",
          "description": "Assortiment de baklawas aux noix et pistaches",
          "price": 8.00,
          "image": "https://images.unsplash.com/photo-1617806501553-d3a6a3a7b227?w=400&h=300&fit=crop"
        },
        {
          "id": 15,
          "name": "Cornes de Gazelle",
          "category": "Pâtisseries Tunisiennes",
          "description": "Pâtisserie en forme de corne fourrée aux amandes",
          "price": 5.00,
          "image": "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop"
        },

        // PÂTISSERIES FRANÇAISES
        {
          "id": 16,
          "name": "Croissant Beurre",
          "category": "Pâtisseries Françaises",
          "description": "Croissant feuilleté au beurre AOP",
          "price": 3.50,
          "image": "https://images.unsplash.com/photo-1613187869034-fa8e42b2ab1c?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
          "id": 17,
          "name": "Pain au Chocolat",
          "category": "Pâtisseries Françaises",
          "description": "Viennoiserie au chocolat noir premium",
          "price": 4.00,
          "image": "https://images.unsplash.com/photo-1681218424681-b4f8228ecea9?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
          "id": 18,
          "name": "Éclair au Café",
          "category": "Pâtisseries Françaises",
          "description": "Éclair garni de crème au café",
          "price": 4.80,
          "image": "https://images.unsplash.com/photo-1677476155023-b24e8182b167?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
          "id": 19,
          "name": "Tarte au Citron",
          "category": "Pâtisseries Françaises",
          "description": "Tartelette au citron meringuée",
          "price": 5.50,
          "image": "https://images.unsplash.com/photo-1630151317982-42427bad4303?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },

        // SALÉS TUNISIENS
        {
          "id": 20,
          "name": "Brik à l'Œuf",
          "category": "Salés Tunisiens",
          "description": "Feuille de brick croustillante avec œuf et thon",
          "price": 6.50,
          "image": "https://media.istockphoto.com/id/1434107974/photo/tunisian-deep-fried-brik-pastry-with-tuna-and-egg-filling-close-up-in-the-plate-horizontal.jpg?s=612x612&w=is&k=20&c=imIJ75RT0UwscmB8u0FR2JNGCKKFzi9TUqjTRFQXZTM="
        },
        {
          "id": 21,
          "name": "Ojja Merguez",
          "category": "Salés Tunisiens",
          "description": "Œufs pochés dans une sauce tomate épicée",
          "price": 9.00,
          "image": "https://media.istockphoto.com/id/2215671470/photo/traditional-tunisian-ojja-with-merguez-in-a-decorated-bowl.jpg?s=612x612&w=is&k=20&c=u4jnz_epWa6p16T3y9DXwDzFadot5gzDXCLumStKxXc="
        },
        {
          "id": 22,
          "name": "Sandwich Tunisien",
          "category": "Salés Tunisiens",
          "description": "Pain traditionnel avec thon, olives et harissa",
          "price": 7.50,
          "image": "https://media.istockphoto.com/id/1491299587/photo/traditional-egyptian-food-hawawshi.jpg?s=612x612&w=is&k=20&c=awY8KQ4G7CxxAC7SVkabX_wQwKbDqg_qOVOdY6Nrrus="
        },
        {
          "id": 23,
          "name": "Salade Méchouia",
          "category": "Salés Tunisiens",
          "description": "Salade de poivrons grillés et thon",
          "price": 8.20,
          "image": "https://media.istockphoto.com/id/1433352257/photo/sliced-egg-and-vegetables-on-a-wooden-table.jpg?s=1024x1024&w=is&k=20&c=cJDR3eIRWojRiFTUgNSTMRFWHC7ByUu8I712zA09uqg="
        },

        // SALÉS FRANÇAIS
        {
          "id": 24,
          "name": "Quiche Lorraine",
          "category": "Salés Français",
          "description": "Quiche au lard et fromage fondant",
          "price": 7.20,
          "image": "https://images.unsplash.com/photo-1650844010413-3f24dc1c182b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
          "id": 25,
          "name": "Croque Monsieur",
          "category": "Salés Français",
          "description": "Toast au jambon et fromage grillé",
          "price": 6.80,
          "image": "https://images.unsplash.com/photo-1531664412848-9610afed156c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
          "id": 26,
          "name": "Salade César",
          "category": "Salés Français",
          "description": "Salade fraîche avec poulet grillé et parmesan",
          "price": 9.00,
          "image": "https://images.unsplash.com/photo-1669283714145-f97867f6c238?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        },
        {
          "id": 27,
          "name": "Sandwich Club",
          "category": "Salés Français",
          "description": "Poulet, bacon, laitue et mayonnaise maison",
          "price": 8.50,
          "image": "https://images.unsplash.com/photo-1712746784291-e29d5d2694d4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        }
      ];
      console.log('✅ Menu local chargé:', this.menuItems.length, 'items');
    },

    setActiveCategory(category) {
      this.activeCategory = category;
    },

    handleSearch(event) {
      this.searchTerm = event.target.value;
    },

    addToCart(item) {
      const cart = JSON.parse(localStorage.getItem('cafetime_cart') || '[]');
      const existingItem = cart.find(cartItem => cartItem.id === item.id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({
          ...item,
          quantity: 1,
          cartId: Date.now()
        });
      }
      
      localStorage.setItem('cafetime_cart', JSON.stringify(cart));
      this.showToast(`✅ ${item.name} ajouté au panier !`);
      
      if (window.openCart) {
        window.openCart();
      }
    },

    handleImageError(event) {
      event.target.src = this.defaultImage;
    },

    resetFilters() {
      this.activeCategory = 'Tous';
      this.searchTerm = '';
    },

    showToast(message) {
      const existingToasts = document.querySelectorAll('.menu-toast');
      existingToasts.forEach(toast => toast.remove());
      
      const toast = document.createElement('div');
      toast.className = 'menu-toast';
      toast.textContent = message;
      document.body.appendChild(toast);
      
      setTimeout(() => {
        if (toast.parentNode) {
          toast.remove();
        }
      }, 3000);
    }
  },
  mounted() {
    this.loadMenu();
  }
}
</script>