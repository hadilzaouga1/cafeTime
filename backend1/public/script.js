// Diaporama
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    // Masquer toutes les slides
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Afficher la slide courante
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function changeSlide(direction) {
    let newIndex = currentSlide + direction;
    if (newIndex < 0) newIndex = slides.length - 1;
    if (newIndex >= slides.length) newIndex = 0;
    showSlide(newIndex);
}

function goToSlide(index) {
    showSlide(index);
}

// Navigation
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

// Chargement du menu
async function loadMenu() {
    try {
        const response = await fetch('/api/menu');
        const menu = await response.json();
        displayMenu(menu);
    } catch (error) {
        console.error('Erreur chargement menu:', error);
        // Données de démo si l'API échoue
        const demoMenu = [
            {
                id: 1,
                name: "Espresso",
                category: "Cafés",
                description: "Expresso court - café intense et aromatique",
                price: 3.50,
                image: "/images/produits/espresso.jpg"
            },
            {
                id: 2,
                name: "Cappuccino",
                category: "Cafés",
                description: "Espresso, lait velouté et mousse légère",
                price: 6.00,
                image: "/images/produits/cappuccino.jpg"
            }
        ];
        displayMenu(demoMenu);
    }
}

function displayMenu(menu) {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';

    menu.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.setAttribute('data-category', item.category);
        
        menuItem.innerHTML = `
            <div class="menu-item-image">
                ☕
            </div>
            <h3>${item.name}</h3>
            <div class="menu-item-category">${item.category}</div>
            <p class="menu-item-description">${item.description}</p>
            <div class="menu-item-price">${item.price.toFixed(2)} €</div>
        `;
        
        menuGrid.appendChild(menuItem);
    });
}

// Filtrage du menu
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Retirer la classe active de tous les boutons
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        // Ajouter la classe active au bouton cliqué
        this.classList.add('active');
        
        const category = this.getAttribute('data-category');
        filterMenu(category);
    });
});

function filterMenu(category) {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Gestion des réservations
document.getElementById('reservationForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const reservation = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        date: formData.get('date'),
        time: formData.get('time'),
        people: formData.get('people'),
        note: formData.get('note')
    };
    
    try {
        const response = await fetch('/api/reservation', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(reservation)
        });
        
        const result = await response.json();
        
        if (result.success) {
            alert('✅ Réservation confirmée! Nous vous attendons avec impatience.');
            this.reset();
        } else {
            alert('❌ Erreur: ' + (result.error || 'Veuillez réessayer.'));
        }
    } catch (error) {
        console.error('Erreur:', error);
        alert('❌ Erreur de connexion. Vérifiez votre connexion internet.');
    }
});

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    // Charger le menu
    loadMenu();
    
    // Configurer la date minimum pour la réservation
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    
    // Diaporama automatique
    setInterval(() => {
        changeSlide(1);
    }, 5000);
    
    // Smooth scroll pour les liens de navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});