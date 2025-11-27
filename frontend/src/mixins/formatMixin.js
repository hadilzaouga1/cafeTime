export default {
  methods: {
    formatPrice(price) {
      return `${parseFloat(price).toFixed(2)} TND`
    },
    
    formatDate(dateString) {
      try {
        if (!dateString) return 'N/A'
        return new Date(dateString).toLocaleDateString('fr-FR', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      } catch (error) {
        return dateString
      }
    }
  }
}