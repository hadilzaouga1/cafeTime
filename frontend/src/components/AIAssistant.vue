<template>
  <div class="ai-assistant" :class="{ 'open': isOpen }">
    <div class="assistant-header">
      <h5>🤖 Assistant CaféTime</h5>
      <button @click="closeAssistant" class="close-btn">
        ✕
      </button>
    </div>
    <div class="chat-container">
      <div class="messages" ref="messagesContainer">
        <div v-for="message in messages" :key="message.id" 
             :class="['message', message.type]">
          <div class="message-content">
            {{ message.content }}
          </div>
          <div class="message-time">
            {{ message.time }}
          </div>
        </div>
      </div>

      <div class="quick-questions">
        <button v-for="question in quickQuestions" 
                :key="question" 
                @click="sendQuickQuestion(question)"
                class="quick-question-btn">
          {{ question }}
        </button>
      </div>

      <div class="input-area">
        <input v-model="userInput" 
               @keypress.enter="sendMessage"
               placeholder="Posez votre question..."
               class="message-input"
               :disabled="isLoading">
        <button @click="sendMessage" class="send-btn" :disabled="isLoading">
          <span v-if="isLoading">⏳</span>
          <span v-else>📤</span>
        </button>
      </div>
    </div>
  </div>

  <!-- Overlay -->
  <div v-if="isOpen" class="assistant-overlay" @click="closeAssistant"></div>

  <!-- Floating Button -->
  <button @click="openAssistant" class="ai-floating-btn">
    🤖
  </button>
</template>

<script>
export default {
  name: 'AIAssistant',
  data() {
    return {
      isOpen: false,
      userInput: '',
      isLoading: false,
      messages: [
        {
          id: 1,
          type: 'bot',
          content: 'Bonjour ! Je suis votre assistant CaféTime. Comment puis-je vous aider ? 😊',
          time: this.getCurrentTime()
        }
      ],
      quickQuestions: [
        'Quels sont vos horaires ?',
        'Avez-vous du WiFi ?',
        'Acceptez-vous les cartes ?',
        'Menu végétarien ?',
        'Faites-vous des événements ?'
      ]
    }
  },
  watch: {
    messages: {
      handler() {
        this.$nextTick(() => {
          this.scrollToBottom();
        });
      },
      deep: true
    }
  },
  methods: {
    openAssistant() {
      this.isOpen = true;
      this.$nextTick(() => {
        this.scrollToBottom();
      });
    },
    
    closeAssistant() {
      this.isOpen = false;
    },
    
    scrollToBottom() {
      const container = this.$refs.messagesContainer;
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    },
    
    sendMessage() {
      if (!this.userInput.trim() || this.isLoading) return;

      const userMessage = this.userInput.trim();
      
      // Ajouter le message de l'utilisateur
      const userMessageObj = {
        id: Date.now(),
        type: 'user',
        content: userMessage,
        time: this.getCurrentTime()
      };
      this.messages.push(userMessageObj);

      this.isLoading = true;
      this.userInput = '';

      // Simuler une réponse de l'IA
      setTimeout(() => {
        this.getAIResponse(userMessage);
        this.isLoading = false;
      }, 1000);
    },
    
    sendQuickQuestion(question) {
      this.userInput = question;
      this.sendMessage();
    },
    
    getAIResponse(userMessage) {
      const message = userMessage.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      
      let response = this.findBestResponse(message);
      
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: response,
        time: this.getCurrentTime()
      };
      
      this.messages.push(botMessage);
    },
    
    findBestResponse(message) {
      const responses = {
        // Horaires
        'horaire': 'Nous sommes ouverts du lundi au vendredi de 7h00 à 22h00, et le week-end de 8h00 à 23h00. 🕐',
        'heure': 'Nous sommes ouverts du lundi au vendredi de 7h00 à 22h00, et le week-end de 8h00 à 23h00. 🕐',
        'ouvert': 'Nous sommes ouverts du lundi au vendredi de 7h00 à 22h00, et le week-end de 8h00 à 23h00. 🕐',
        'ferme': 'Nous sommes ouverts du lundi au vendredi de 7h00 à 22h00, et le week-end de 8h00 à 23h00. 🕐',
        
        // WiFi
        'wifi': 'Oui ! Nous offrons du WiFi gratuit à tous nos clients. 📶',
        'internet': 'Oui ! Nous offrons du WiFi gratuit à tous nos clients. 📶',
        'connection': 'Oui ! Nous offrons du WiFi gratuit à tous nos clients. 📶',
        
        // Paiement
        'carte': 'Nous acceptons toutes les cartes de crédit ainsi que les paiements mobiles. 💳',
        'paiement': 'Nous acceptons toutes les cartes de crédit ainsi que les paiements mobiles. 💳',
        'cb': 'Nous acceptons toutes les cartes de crédit ainsi que les paiements mobiles. 💳',
        'credit': 'Nous acceptons toutes les cartes de crédit ainsi que les paiements mobiles. 💳',
        
        // Végétarien
        'vegetarien': 'Nous avons plusieurs options végétariennes : salades, sandwichs, et pâtisseries. 🥗',
        'vegan': 'Nous avons quelques options végétaliennes, n\'hésitez pas à demander à notre personnel ! 🌱',
        
        // Réservation
        'reservation': 'Vous pouvez réserver une table via notre page de réservation ou en appelant le +216 12 345 678. 📞',
        'reserver': 'Vous pouvez réserver une table via notre page de réservation ou en appelant le +216 12 345 678. 📞',
        'table': 'Vous pouvez réserver une table via notre page de réservation ou en appelant le +216 12 345 678. 📞',
        
        // Livraison
        'livraison': 'Nous proposons la livraison dans un rayon de 5km. Délai moyen : 30 minutes. 🛵',
        'livrer': 'Nous proposons la livraison dans un rayon de 5km. Délai moyen : 30 minutes. 🛵',
        'emporter': 'Oui, nous proposons le service à emporter ! 📦',
        
        // Événements
        'evenement': 'Nous organisons des événements spéciaux ! Contactez-nous pour plus d\'informations. 🎉',
        'anniversaire': 'Nous organisons des fêtes d\'anniversaire ! Contactez-nous pour plus d\'informations. 🎂',
        'fete': 'Nous organisons des événements spéciaux ! Contactez-nous pour plus d\'informations. 🎉',
        
        // Prix
        'prix': 'Nos prix varient de 7DT à 20DT selon les produits. Consultez notre menu pour plus de détails! 💰',
        'tarif': 'Nos prix varient de 7DT à 20DT selon les produits. Consultez notre menu pour plus de détails! 💰',
        'cher': 'Nos prix sont compétitifs et reflètent la qualité de nos produits. 💎',
        
        // Parking
        'parking': 'Nous avons un parking gratuit à proximité immédiate. 🅿️',
        'voiture': 'Nous avons un parking gratuit à proximité immédiate. 🅿️',
        
        // Adresse
        'adresse': 'Nous sommes situés au Avenue Habib Bourguiba, Tunis, Tunisia 📍',
        'localisation': 'Nous sommes situés au Avenue Habib Bourguiba, Tunis, Tunisia 📍',
        'ou': 'Nous sommes situés au Avenue Habib Bourguiba, Tunis, Tunisia 📍',
        
        // Menu
        'menu': 'Vous pouvez consulter notre menu complet sur la page "Menu" de notre site ! 📋',
        'plat': 'Nous proposons une large sélection de cafés, pâtisseries et plats salés. Découvrez notre menu ! 🍽️',
        'boisson': 'Nous proposons cafés, thés, chocolats chauds et boissons fraîches. Découvrez notre carte ! ☕',
        
        // Café
        'cafe': 'Nous proposons une large gamme de cafés : espresso, cappuccino, latte, cafés tunisiens et nos créations signature ! ☕',
        'espresso': 'Notre espresso classico est à 4.50 TND - un café pur et intense ! ☕',
        'cappuccino': 'Notre cappuccino crémeux est à 6.50 TND - espresso équilibré avec mousse de lait onctueuse ! ☕',
        
        // Contact
        'contact': 'Vous pouvez nous joindre au +216 12 345 678 ou par email : contact@cafetime.tn 📞',
        'telephone': 'Notre numéro est le +216 12 345 678 📞',
        'appeler': 'Vous pouvez nous appeler au +216 12 345 678 📞',
        'email': 'Notre email : contact@cafetime.tn 📧'
      };

      // Recherche de correspondance
      for (const [keyword, answer] of Object.entries(responses)) {
        if (message.includes(keyword)) {
          return answer;
        }
      }

      // Réponse par défaut
      return 'Je suis désolé, je n\'ai pas d\'information spécifique sur ce sujet. ' +
             'Vous pouvez nous appeler au +216 12 345 678 pour plus d\'informations. 📞';
    },
    
    getCurrentTime() {
      return new Date().toLocaleTimeString('fr-FR', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    }
  }
}
</script>

<style scoped>
.ai-assistant {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 350px;
  height: 500px;
  background: #1a1a1a;
  border: 2px solid #D1B87A;
  border-radius: 15px;
  z-index: 1001;
  display: flex;
  flex-direction: column;
  transform: translateY(100%);
  opacity: 0;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

.ai-assistant.open {
  transform: translateY(0);
  opacity: 1;
}

.assistant-header {
  padding: 1rem;
  border-bottom: 1px solid #333;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #0E0E0E;
  border-radius: 15px 15px 0 0;
}

.assistant-header h5 {
  color: #D1B87A;
  margin: 0;
  font-size: 1.1rem;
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

.chat-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.messages {
  flex: 1;
  padding: 1rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.message {
  max-width: 85%;
  padding: 0.8rem 1rem;
  border-radius: 15px;
  position: relative;
  animation: messageAppear 0.3s ease;
}

@keyframes messageAppear {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.message.user {
  align-self: flex-end;
  background: #D1B87A;
  color: #0E0E0E;
  border-bottom-right-radius: 5px;
}

.message.bot {
  align-self: flex-start;
  background: #2a2a2a;
  color: #F3F3F3;
  border-bottom-left-radius: 5px;
  border: 1px solid #333;
}

.message-time {
  font-size: 0.7rem;
  opacity: 0.7;
  margin-top: 0.3rem;
  text-align: right;
}

.message.user .message-time {
  text-align: right;
}

.message.bot .message-time {
  text-align: left;
}

.quick-questions {
  padding: 1rem;
  border-top: 1px solid #333;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  max-height: 120px;
  overflow-y: auto;
}

.quick-question-btn {
  background: transparent;
  border: 1px solid #D1B87A;
  color: #D1B87A;
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.quick-question-btn:hover {
  background: #D1B87A;
  color: #0E0E0E;
}

.input-area {
  padding: 1rem;
  border-top: 1px solid #333;
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.message-input {
  flex: 1;
  background: #0E0E0E;
  border: 1px solid #333;
  border-radius: 20px;
  padding: 0.8rem 1rem;
  color: #F3F3F3;
  outline: none;
  font-size: 0.9rem;
}

.message-input:focus {
  border-color: #D1B87A;
}

.message-input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.send-btn {
  background: #D1B87A;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #0E0E0E;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1.1rem;
}

.send-btn:hover:not(:disabled) {
  background: #B08B2E;
  transform: scale(1.05);
}

.send-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.ai-floating-btn {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 60px;
  height: 60px;
  background: #D1B87A;
  border: none;
  border-radius: 50%;
  color: #0E0E0E;
  font-size: 1.5rem;
  cursor: pointer;
  z-index: 1000;
  box-shadow: 0 5px 15px rgba(209, 184, 122, 0.3);
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ai-floating-btn:hover {
  background: #B08B2E;
  transform: scale(1.1);
  box-shadow: 0 8px 25px rgba(209, 184, 122, 0.4);
}

.assistant-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
}

/* Scrollbar */
.messages::-webkit-scrollbar {
  width: 6px;
}

.messages::-webkit-scrollbar-track {
  background: #1a1a1a;
}

.messages::-webkit-scrollbar-thumb {
  background: #D1B87A;
  border-radius: 3px;
}

.messages::-webkit-scrollbar-thumb:hover {
  background: #B08B2E;
}

@media (max-width: 480px) {
  .ai-assistant {
    width: 100%;
    height: 100%;
    bottom: 0;
    right: 0;
    border-radius: 0;
    border: none;
  }
  
  .ai-floating-btn {
    bottom: 80px;
    right: 20px;
  }
  
  .message {
    max-width: 90%;
  }
}
</style>