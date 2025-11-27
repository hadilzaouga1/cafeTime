import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

const API_BASE_URL = 'http://localhost:3000'

export function useMenu() {
  const activeCategory = ref('Tous')
  const searchTerm = ref('')
  const menuItems = ref([])
  const isLoading = ref(false)

  const categories = computed(() => {
    const allCategories = ['Tous', ...new Set(menuItems.value.map(item => item.category))]
    return allCategories.filter(category => category)
  })

  const filteredMenu = computed(() => {
    let filtered = menuItems.value
    
    // Filtre par catégorie
    if (activeCategory.value !== 'Tous') {
      filtered = filtered.filter(item => item.category === activeCategory.value)
    }
    
    // Filtre par recherche
    if (searchTerm.value) {
      const term = searchTerm.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      filtered = filtered.filter(item =>
        item.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(term) ||
        item.description.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(term) ||
        item.category.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(term)
      )
    }
    
    return filtered
  })

  const setActiveCategory = (category) => {
    activeCategory.value = category
  }

  const setSearchTerm = (term) => {
    searchTerm.value = term
  }

  const loadMenu = async () => {
    isLoading.value = true
    try {
      // Essayer l'API d'abord
      const response = await axios.get(`${API_BASE_URL}/api/menu`)
      menuItems.value = response.data
      console.log('✅ Menu chargé depuis API:', menuItems.value.length, 'items')
    } catch (error) {
      console.warn('⚠️ API non disponible, chargement du menu local')
      // Charger le menu local en fallback
      menuItems.value = await getLocalMenu()
    } finally {
      isLoading.value = false
    }
  }

  const getLocalMenu = async () => {
    // Retourner le menu complet avec tous les IDs
    return [
      // ... Insérez ici tout le contenu du menu.json 
      // (la liste complète des 30 items)
      [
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
    "image": "https://plus.unsplash.com/premium_photo-1723759448747-1d174225e61f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    "id": 4,
    "name": "Café Arabe Traditionnel",
    "category": "Cafés Tunisiens",
    "description": "Café arabe authentique préparé dans une dallah",
    "price": 5.00,
    "image": "https://images.unsplash.com/photo-1670351230643-27f874d17025?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
  {
    "id": 9,
    "name": "Matcha Latte Cérémonial",
    "category": "Boissons",
    "description": "Matcha premium japonais avec lait bio",
    "price": 8.50,
    "image": "https://images.unsplash.com/photo-1631679263367-9095fca628de?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    "id": 10,
    "name": "Chocolat Viennois",
    "category": "Boissons",
    "description": "Chocolat belge avec crème fouettée",
    "price": 6.80,
    "image": "https://plus.unsplash.com/premium_photo-1695750678195-beb8ba487094?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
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
    "image": "https://images.unsplash.com/photo-1617806501553-d3a6a3a7b227?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    "id": 15,
    "name": "Cornes de Gazelle",
    "category": "Pâtisseries Tunisiennes",
    "description": "Pâtisserie en forme de corne fourrée aux amandes",
    "price": 5.00,
    "image": "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=400&h=300&fit=crop"
  },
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
]
    ]
  }

  onMounted(() => {
    loadMenu()
  })

  return {
    menuItems: filteredMenu,
    categories,
    activeCategory,
    searchTerm,
    isLoading,
    setActiveCategory,
    setSearchTerm,
    loadMenu
  }
}