<template>
  <div class="card gold-card">
    <!--  SLOT pour le header -->
    <div class="card-header" v-if="$slots.header">
      <slot name="header"></slot>
    </div>
    <!-- SLOT pour le contenu principal -->
    <div class="card-body">
      <slot></slot>
    </div>
    <!-- SLOT pour le footer -->
    <div class="card-footer" v-if="$slots.footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Card'
}
</script>

<style scoped>
.gold-card {
  border: 2px solid #D1B87A;
  border-radius: 15px;
  background: #1a1a1a;
  color: #F3F3F3;
  transition: all 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.gold-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(209, 184, 122, 0.2);
}

.card-header {
  padding: 1.5rem 1.5rem 0.5rem;
  background: transparent;
  border-bottom: none;
}

.card-body {
  padding: 0.5rem 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.card-footer {
  padding: 1rem 1.5rem 1.5rem;
  background: transparent;
  border-top: 1px solid #333;
}

.card-header h4 {
  color: #D1B87A;
  font-family: 'Cormorant Garamond', serif;
  text-align: center;
  margin: 0;
}

.specialty-icon {
  font-size: 3rem;
  text-align: center;
  margin-bottom: 1rem;
}
</style>