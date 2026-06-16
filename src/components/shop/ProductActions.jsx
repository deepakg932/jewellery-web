import React, { useState } from 'react'
import { Heart, ShoppingBag, Eye, Share2 } from 'lucide-react'

const ProductActions = ({ product, onQuickView, onAddToCart, onWishlist }) => {
  const [isWishlisted, setIsWishlisted] = useState(false)

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted)
    onWishlist && onWishlist(product)
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={() => onQuickView && onQuickView(product)}
        className="p-2 border border-gray-200 rounded-full hover:border-[#b76e79] hover:text-[#b76e79] transition"
        title="Quick View"
      >
        <Eye className="w-4 h-4" />
      </button>
      <button
        onClick={handleWishlist}
        className="p-2 border border-gray-200 rounded-full hover:border-[#b76e79] hover:text-[#b76e79] transition"
        title="Add to Wishlist"
      >
        <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#b76e79] text-[#b76e79]' : ''}`} />
      </button>
      <button
        onClick={() => onAddToCart && onAddToCart(product)}
        className="p-2 border border-gray-200 rounded-full hover:border-[#b76e79] hover:text-[#b76e79] transition"
        title="Add to Cart"
      >
        <ShoppingBag className="w-4 h-4" />
      </button>
      <button
        className="p-2 border border-gray-200 rounded-full hover:border-[#b76e79] hover:text-[#b76e79] transition"
        title="Share"
      >
        <Share2 className="w-4 h-4" />
      </button>
    </div>
  )
}

export default ProductActions