const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Servir les fichiers statiques du backend
app.use('/images', express.static(path.join(__dirname, 'public', 'images')));
app.use(express.static('public'));

// Chemins des fichiers
const DATA_DIR = path.join(__dirname, 'data');
const MENU_FILE = path.join(DATA_DIR, 'menu.json');
const RES_FILE = path.join(DATA_DIR, 'reservations.json');

// S'assurer que le dossier data existe
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Helper functions
function readJSON(filePath) {
    try {
        if (fs.existsSync(filePath)) {
            const data = fs.readFileSync(filePath, 'utf8');
            return JSON.parse(data);
        }
        return [];
    } catch (error) {
        console.log('Fichier non trouvé, création...', filePath);
        return [];
    }
}

function writeJSON(filePath, data) {
    try {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error('Erreur écriture:', error);
        return false;
    }
}

// Initialiser les fichiers de données si ils n'existent pas
if (!fs.existsSync(MENU_FILE)) {
    const initialMenu = [
        {
            "id": 1,
            "name": "Espresso",
            "category": "Cafés",
            "description": "Expresso court - café intense et aromatique",
            "price": 3.50,
            "image": "/images/espresso.jpg"
        },
        {
            "id": 2,
            "name": "Cappuccino", 
            "category": "Cafés",
            "description": "Espresso, lait velouté et mousse légère",
            "price": 6.00,
            "image": "/images/cappuccino.jpg"
        },
        {
            "id": 3,
            "name": "Latte",
            "category": "Cafés", 
            "description": "Espresso allongé avec beaucoup de lait, doux et crémeux",
            "price": 6.50,
            "image": "/images/latte.jpg"
        },
        {
            "id": 4, 
            "name": "Flat White",
            "category": "Cafés",
            "description": "Double espresso et microfoam - texture soyeuse", 
            "price": 6.75,
            "image": "/images/flatwhite.jpg"
        },
        {
            "id": 5,
            "name": "Café Turc",
            "category": "Cafés Tunisiens", 
            "description": "Préparé traditionnellement, corsé et parfumé",
            "price": 3.00,
            "image": "/images/cafeturc.jpg"
        },
        {
            "id": 6,
            "name": "Capucin Tunisien", 
            "category": "Cafés Tunisiens",
            "description": "Version locale du capuccino, touche tunisienne",
            "price": 5.50,
            "image": "/images/capucintn.jpg"
        },
        {
            "id": 7,
            "name": "Matcha Latte",
            "category": "Boissons",
            "description": "Poudre de matcha japonaise, lait chaud, onctueux", 
            "price": 7.00,
            "image": "/images/matchalatte.jpg"
        },
        {
            "id": 8,
            "name": "CaféTime Gold Latte",
            "category": "Signature",
            "description": "Signature CaféTime: latte infusion d'épices, sirop de vanille, mousse dorée",
            "price": 8.50, 
            "image": "/images/goldlatte.jpg"
        }
    ];
    writeJSON(MENU_FILE, initialMenu);
}

// Routes API
app.get('/api/menu', (req, res) => {
    const menu = readJSON(MENU_FILE);
    res.json(menu);
});

app.post('/api/reservations', (req, res) => {
    const reservation = req.body;
    
    if (!reservation.name || !reservation.phone || !reservation.date || !reservation.people) {
        return res.status(400).json({ error: 'Champs manquants' });
    }

    const reservations = readJSON(RES_FILE);
    reservation.id = Date.now();
    reservation.createdAt = new Date().toISOString();
    
    reservations.push(reservation);
    
    if (writeJSON(RES_FILE, reservations)) {
        res.json({ success: true, message: 'Réservation enregistrée' });
    } else {
        res.status(500).json({ error: 'Erreur sauvegarde' });
    }
});

// Route pour vérifier les images
app.get('/api/images/:imageName', (req, res) => {
    const imageName = req.params.imageName;
    const imagePath = path.join(__dirname, 'public', 'images', imageName);
    
    if (fs.existsSync(imagePath)) {
        res.json({ exists: true, path: imagePath });
    } else {
        res.json({ exists: false, path: imagePath });
    }
});

app.listen(PORT, () => {
    console.log(`✅ CaféTime démarré: http://localhost:${PORT}`);
    console.log(`📁 Dossier images: ${path.join(__dirname, 'public', 'images')}`);
    console.log(`🌐 Images disponibles sur: http://localhost:${PORT}/images/`);
});