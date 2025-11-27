<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-column">
          <div class="footer-brand">
            <h4 class="text-gold">
              <img src="../assets/logo.jpg" alt="CaféTime" class="footer-logo">
              CaféTime
            </h4>
            <p class="footer-text">Un moment d'élégance — Gold Soft Taste ✨</p>
            <div class="social-links">
              <a href="https://www.facebook.com" target="_blank" class="social-btn" aria-label="Facebook">
                <i class="bi bi-facebook"></i>
              </a>
              <a href="https://www.instagram.com" target="_blank" class="social-btn" aria-label="Instagram">
                <i class="bi bi-instagram"></i>
              </a>
              <a href="https://www.twitter.com" target="_blank" class="social-btn" aria-label="Twitter">
                <i class="bi bi-twitter"></i>
              </a>
              <a href="https://www.tiktok.com" target="_blank" class="social-btn" aria-label="TikTok">
                <i class="bi bi-tiktok"></i>
              </a>
            </div>
          </div>
        </div>

        <!-- Colonne Navigation -->
        <div class="footer-column">
          <h5 class="footer-title">Navigation</h5>
          <ul class="footer-links">
            <li>
              <router-link to="/" class="footer-link" @click="scrollToTop">
                <i class="bi bi-house me-2"></i>Accueil
              </router-link>
            </li>
            <li>
              <router-link to="/menu" class="footer-link" @click="scrollToTop">
                <i class="bi bi-menu-button me-2"></i>Menu
              </router-link>
            </li>
            <li>
              <router-link to="/reservation" class="footer-link" @click="scrollToTop">
                <i class="bi bi-calendar-check me-2"></i>Réservation
              </router-link>
            </li>
            <li>
              <router-link to="/contact" class="footer-link" @click="scrollToTop">
                <i class="bi bi-envelope me-2"></i>Contact
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Colonne Contact -->
        <div class="footer-column">
          <h5 class="footer-title">Contact</h5>
          <div class="footer-contact">
            <div class="contact-item">
              <i class="bi bi-geo-alt text-gold"></i>
              <div>
                <p>Avenue Habib Bourguiba</p>
                <p>Tunis, Tunisia</p>
              </div>
            </div>
            <div class="contact-item">
              <i class="bi bi-telephone text-gold"></i>
              <a href="tel:+21612345678" class="contact-link">+216 12 345 678</a>
            </div>
            <div class="contact-item">
              <i class="bi bi-envelope text-gold"></i>
              <a href="mailto:contact@cafetime.tn" class="contact-link">contact@cafetime.tn</a>
            </div>
          </div>
        </div>

        <!-- Colonne Horaires -->
        <div class="footer-column">
          <h5 class="footer-title">Horaires d'Ouverture</h5>
          <div class="footer-hours">
            <div class="hours-item">
              <strong class="hours-day">Lun - Ven</strong>
              <span class="hours-time">7h - 22h</span>
            </div>
            <div class="hours-item">
              <strong class="hours-day">Samedi</strong>
              <span class="hours-time">8h - 23h</span>
            </div>
            <div class="hours-item">
              <strong class="hours-day">Dimanche</strong>
              <span class="hours-time">8h - 23h</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Ligne de séparation -->
      <div class="footer-separator"></div>

      <!-- Copyright -->
      <div class="footer-bottom">
        <p class="copyright">
          <i class="bi bi-c-circle me-1"></i> 2025 CaféTime. Tous droits réservés.
        </p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'FooterSection',
  methods: {
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
</script>

<style scoped>
.footer {
  background: linear-gradient(135deg, var(--dark-bg) 0%, #1a1a1a 100%);
  border-top: 2px solid var(--gold-primary);
  padding: 3rem 0 1.5rem;
  margin-top: auto;
  width: 100%;
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1.5fr 1.5fr;
  gap: 2rem;
  margin-bottom: 2rem;
}

.footer-column {
  display: flex;
  flex-direction: column;
}

.footer-brand {
  margin-bottom: 1rem;
}

.footer-logo {
  height: 40px;
  width: 40px;
  border-radius: 10px;
  margin-right: 12px;
  object-fit: cover;
}

.footer-brand h4 {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.5rem;
}

.footer-text {
  color: var(--text-muted);
  margin-bottom: 1.5rem;
  line-height: 1.5;
  font-size: 0.9rem;
}

.social-links {
  display: flex;
  gap: 0.8rem;
}

.social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 2px solid var(--gold-primary);
  border-radius: 50%;
  color: var(--gold-primary);
  text-decoration: none;
  transition: all 0.3s ease;
  font-size: 1.1rem;
  cursor: pointer;
}

.social-btn:hover {
  background: var(--gold-primary);
  color: var(--dark-bg);
  transform: translateY(-2px);
}

.footer-title {
  color: var(--gold-primary);
  margin-bottom: 1.5rem;
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.2rem;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 0.8rem;
}

.footer-link {
  color: var(--text-muted);
  text-decoration: none;
  display: flex;
  align-items: center;
  transition: all 0.3s ease;
  padding: 0.3rem 0;
  font-size: 0.95rem;
  cursor: pointer;
}

.footer-link:hover,
.footer-link.router-link-active {
  color: var(--gold-primary);
  transform: translateX(5px);
}

.footer-contact {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.contact-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.contact-item i {
  margin-top: 0.2rem;
  flex-shrink: 0;
  font-size: 1.1rem;
}

.contact-item p {
  color: var(--text-muted);
  margin: 0;
  line-height: 1.4;
  font-size: 0.95rem;
}

.contact-link {
  color: var(--text-muted);
  text-decoration: none;
  margin: 0;
  line-height: 1.4;
  font-size: 0.95rem;
  transition: color 0.3s ease;
  cursor: pointer;
}

.contact-link:hover {
  color: var(--gold-primary);
}

.footer-hours {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.hours-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--dark-border);
}

.hours-day {
  color: var(--text-light);
  font-size: 0.95rem;
}

.hours-time {
  color: var(--gold-primary);
  font-weight: 600;
  font-size: 0.95rem;
}

.footer-separator {
  height: 1px;
  background: var(--dark-border);
  margin: 2rem 0;
}

.footer-bottom {
  text-align: center;
}

.copyright {
  color: var(--text-muted);
  margin: 0;
  font-size: 0.9rem;
}

@media (max-width: 1024px) {
  .footer-content {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
}

@media (max-width: 768px) {
  .footer {
    padding: 2rem 0 1.5rem;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
  
  .footer-brand h4 {
    justify-content: center;
  }
  
  .social-links {
    justify-content: center;
  }
  
  .contact-item {
    justify-content: center;
    text-align: center;
  }
  
  .hours-item {
    justify-content: space-between;
    max-width: 300px;
    margin: 0 auto;
  }
}

@media (max-width: 480px) {
  .footer {
    padding: 1.5rem 0 1rem;
  }
  
  .footer-content {
    gap: 1.5rem;
  }
  
  .footer-logo {
    height: 35px;
    width: 35px;
  }
  
  .social-btn {
    width: 35px;
    height: 35px;
    font-size: 1rem;
  }
}
</style>