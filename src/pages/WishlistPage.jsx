import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, Trash2, ShoppingBag, ShoppingCart, Sparkles, Star } from 'lucide-react'
import { useWishlist } from '../hooks/useWishlist'
import { useCart } from '../hooks/useCart'
import toast from 'react-hot-toast'

const WishlistPage = () => {
  const { items, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  const moveToCart = (item) => {
    addToCart(item, 1)
    removeFromWishlist(item.id)
    toast.success(`${item.name} moved to cart!`, {
      icon: '✨',
      duration: 2000,
      style: {
        background: '#FFFFFF',
        color: '#b76e79',
        border: '1px solid #b76e79',
      },
    })
  }

  const handleAddToCart = (item) => {
    addToCart(item, 1)
    toast.success(`${item.name} added to cart!`, {
      icon: '🛍️',
      duration: 2000,
      style: {
        background: '#FFFFFF',
        color: '#b76e79',
        border: '1px solid #b76e79',
      },
    })
  }

  const handleRemove = (id, name) => {
    removeFromWishlist(id)
    toast.success(`${name} removed from wishlist`, {
      icon: '💔',
      duration: 2000,
    })
  }

  const clearAllWishlist = () => {
    if (window.confirm('Are you sure you want to clear your entire wishlist?')) {
      items.forEach(item => removeFromWishlist(item.id))
      toast.success('Wishlist cleared', {
        icon: '🗑️',
        duration: 2000,
      })
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-gradient-to-b from-white to-gray-50">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-rose-50 rounded-full mb-6 animate-scaleIn">
            <Heart className="w-12 h-12 text-rose-400" />
          </div>
          <h2 className="text-3xl font-light mb-3">Your wishlist is <span className="text-rose-500">empty</span></h2>
          <p className="text-gray-400 mb-8">Save your favorite items here. Start exploring our collection!</p>
          <Link to="/shop" className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-rose-500 to-rose-600 text-white rounded-full hover:from-rose-600 hover:to-rose-700 transition-all duration-300 hover:shadow-lg hover:shadow-rose-200">
            <ShoppingBag className="w-4 h-4" />
            Start Shopping
            <Sparkles className="w-4 h-4" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-rose-50 rounded-full">
              <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            </div>
            <h1 className="text-3xl font-light">My Wishlist</h1>
            <span className="text-sm text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          
          <button
            onClick={clearAllWishlist}
            className="text-sm text-red-500 hover:text-red-600 transition-colors flex items-center gap-1"
          >
            <Trash2 className="w-4 h-4" />
            Clear All
          </button>
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div key={item.id} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
              {/* Image Container */}
              <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                <Link to={`/product/${item.id}`}>
                  <div className="relative aspect-square overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                  </div>
                </Link>
                
                {/* Remove Button */}
                <button 
                  onClick={() => handleRemove(item.id, item.name)} 
                  className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:bg-red-500 hover:text-white transition-all duration-300 hover:scale-110"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                {/* Badge */}
                {item.badge && (
                  <span className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-semibold shadow-md ${
                    item.badge === 'Sale' ? 'bg-emerald-500 text-white' : 
                    item.badge === 'Best Seller' ? 'bg-rose-500 text-white' :
                    item.badge === 'New' ? 'bg-blue-500 text-white' :
                    'bg-amber-500 text-white'
                  }`}>
                    {item.badge}
                  </span>
                )}

                {/* Discount Badge */}
                {item.originalPrice && (
                  <span className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm rounded-full px-2 py-1 shadow-md">
                    <span className="text-xs font-bold text-rose-500">
                      -{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
                    </span>
                  </span>
                )}
              </div>

              {/* Product Info */}
              <div className="p-4">
                <Link to={`/product/${item.id}`}>
                  <h3 className="font-medium text-gray-800 hover:text-rose-500 transition-colors line-clamp-1">
                    {item.name}
                  </h3>
                </Link>
                
                {item.category && (
                  <p className="text-xs text-gray-400 mt-1">{item.category}</p>
                )}
                
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-xl font-semibold text-gray-900">${item.price}</span>
                  {item.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">${item.originalPrice}</span>
                  )}
                </div>

                {/* Rating */}
                {item.rating && (
                  <div className="flex items-center gap-1 mt-2">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < Math.floor(item.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    {item.reviews && (
                      <span className="text-xs text-gray-400">({item.reviews})</span>
                    )}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-2 mt-4">
                  <button 
                    onClick={() => handleAddToCart(item)} 
                    className="flex-1 bg-gray-900 text-white rounded-xl py-2.5 text-sm font-medium hover:bg-rose-500 transition-all duration-300 flex items-center justify-center gap-2 group"
                  >
                    <ShoppingCart className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    Add to Cart
                  </button>
                  <button 
                    onClick={() => moveToCart(item)}
                    className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium hover:border-rose-400 hover:text-rose-500 transition-all duration-300"
                    title="Move to Cart"
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Continue Shopping Button */}
        <div className="text-center mt-12">
          <Link 
            to="/shop" 
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-gray-700 rounded-full border-2 border-gray-200 hover:border-rose-400 hover:text-rose-500 transition-all duration-300 hover:shadow-lg"
          >
            <ShoppingBag className="w-4 h-4" />
            Continue Shopping
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  )
}

export default WishlistPage