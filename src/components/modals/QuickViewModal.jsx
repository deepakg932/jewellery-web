import React, { useState } from 'react'
import { X, Heart, Star, Minus, Plus } from 'lucide-react'
import { useCart } from '../../hooks/useCart'

const QuickViewModal = ({ product, onClose }) => {
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState('')
  const [isWishlisted, setIsWishlisted] = useState(false)
  const { addToCart } = useCart()

  if (!product) return null

  const sizes = ['XS', 'S', 'M', 'L', 'XL']
  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0

  const renderStars = (rating) => {
    return (
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className={`w-4 h-4 ${i < rating ? 'fill-[#b76e79] text-[#b76e79]' : 'text-gray-300'}`} />
        ))}
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart({ ...product, quantity, selectedSize })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <h3 className="text-xl font-light">Quick View</h3>
          <button onClick={onClose} className="hover:bg-gray-100 p-2 rounded-full transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <img src={product.image} alt={product.name} className="rounded-xl w-full" />
            
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl font-light mb-1">{product.name}</h2>
                {renderStars(product.rating)}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-2xl font-semibold">${product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-gray-400 line-through">${product.originalPrice}</span>
                    {discount > 0 && <span className="text-sm text-green-600">-{discount}%</span>}
                  </>
                )}
              </div>

              <p className="text-gray-500 text-sm">{product.description}</p>

              {/* Size */}
              <div>
                <span className="text-sm font-medium block mb-2">Select Size</span>
                <div className="flex gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-10 h-10 rounded-full border transition ${selectedSize === size ? 'border-[#b76e79] bg-[#b76e79]/10 text-[#b76e79]' : 'border-gray-200'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <span className="text-sm font-medium block mb-2">Quantity</span>
                <div className="flex items-center border rounded-full w-32">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 flex items-center justify-center">-</button>
                  <span className="flex-1 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 flex items-center justify-center">+</button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button onClick={handleAddToCart} className="flex-1 btn-primary">Add to Cart</button>
                <button onClick={() => setIsWishlisted(!isWishlisted)} className="w-12 h-12 border rounded-full flex items-center justify-center hover:border-[#b76e79] transition">
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#b76e79] text-[#b76e79]' : ''}`} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default QuickViewModal