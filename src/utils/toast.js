// utils/toast.js
import toast from 'react-hot-toast'

export const showToast = (message, type) => {
  const icons = {
    success: '✅',
    error: '❌',
    cart: '🛍️',
    wishlist_add: '❤️',
    wishlist_remove: '💔'
  }
  
  const icon = icons[type] || '✨'
  
  toast.success(message, {
    icon: icon,
    duration: 2000,
    position: 'top-right',
    style: {
      background: '#FFFFFF',
      color: '#b76e79',
      border: '1px solid #b76e79',
      borderRadius: '12px',
      padding: '12px 20px',
      fontWeight: '500',
    },
  })
}

// Use like this:
// showToast('Pearl Drop Earrings added to cart!', 'cart')