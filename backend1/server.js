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

// Servir les fichiers statiques du build Vue
app.use(express.static(path.join(__dirname, 'dist')));

// Chemins des fichiers
const DATA_DIR = path.join(__dirname, 'data');
const MENU_FILE = path.join(DATA_DIR, 'menu.json');
const RES_FILE = path.join(DATA_DIR, 'reservations.json');

// S'assurer que le dossier data existe
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initialiser les fichiers JSON 
if (!fs.existsSync(MENU_FILE)) {
  fs.writeFileSync(MENU_FILE, JSON.stringify([], null, 2));
}
if (!fs.existsSync(RES_FILE)) {
  fs.writeFileSync(RES_FILE, JSON.stringify([], null, 2));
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
    console.log('Fichier non trouvé ou erreur lecture:', filePath, error.message);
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

// Routes API
app.get('/api/menu', (req, res) => {
  try {
    const menu = readJSON(MENU_FILE);
    console.log('📋 Menu chargé:', menu.length, 'items');
    res.json(menu);
  } catch (error) {
    console.error('❌ Erreur lecture menu:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

app.post('/api/reservation', (req, res) => {
  try {
    const reservation = req.body;
    
    console.log('📝 Réservation reçue:', {
      name: reservation.name,
      date: reservation.date,
      time: reservation.time,
      people: reservation.people,
      cartItems: reservation.cartItems ? reservation.cartItems.length : 0
    });
    
    // Validation
    if (!reservation.name || !reservation.phone || !reservation.date || !reservation.people) {
      return res.status(400).json({ 
        success: false,
        error: 'Champs manquants: nom, téléphone, date et nombre de personnes sont obligatoires' 
      });
    }

    const reservations = readJSON(RES_FILE);
    
    // S'assurer que l'ID est unique
    const newReservation = {
      id: reservation.id || Date.now(),
      name: reservation.name,
      phone: reservation.phone,
      date: reservation.date,
      time: reservation.time,
      people: reservation.people,
      note: reservation.note || '',
      cartItems: reservation.cartItems || [],
      totalPrice: reservation.totalPrice || 0,
      createdAt: reservation.createdAt || new Date().toISOString()
    };
    
    reservations.push(newReservation);
    
    if (writeJSON(RES_FILE, reservations)) {
      console.log('✅ Réservation sauvegardée:', newReservation.id);
      res.json({ 
        success: true, 
        message: 'Réservation enregistrée',
        reservation: newReservation
      });
    } else {
      console.error('❌ Erreur sauvegarde réservation');
      res.status(500).json({ 
        success: false,
        error: 'Erreur sauvegarde' 
      });
    }
  } catch (error) {
    console.error('❌ Erreur réservation:', error);
    res.status(500).json({ 
      success: false,
      error: 'Erreur serveur: ' + error.message 
    });
  }
});

app.get('/api/reservations', (req, res) => {
  try {
    const reservations = readJSON(RES_FILE);
    console.log('📋 Réservations chargées:', reservations.length);
    res.json(reservations);
  } catch (error) {
    console.error('❌ Erreur lecture réservations:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Route pour les images (placeholder)
app.get('/images/:imageName', (req, res) => {
  const imageName = req.params.imageName;
  res.redirect(`https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop`);
});

// Route de l'API
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'API CaféTime fonctionne correctement',
    timestamp: new Date().toISOString()
  });
});

// Gérer toutes les  routes pour le SPA Vue
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n🎉 CaféTime démarré avec succès!`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`📁 Dossier static: ${path.join(__dirname, 'dist')}`);
  console.log(`📊 Fichier données: ${DATA_DIR}`);
  console.log(`\n✅ API Endpoints:`);
  console.log(`   GET  /api/menu`);
  console.log(`   GET  /api/reservations`);
  console.log(`   POST /api/reservation`);
  console.log(`   GET  /api/health`);
  console.log(`\n🚀 Prêt à recevoir des requêtes...\n`);
});