import React, { useState, useEffect } from 'react'
import { Heart, Share2, Star, Truck, RotateCcw, Shield, Gift, ChevronLeft, ChevronRight } from 'lucide-react'
import { useParams, useNavigate } from 'react-router-dom'
import { apiService } from '../../services/api'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [productImages, setProductImages] = useState([])
  const [relatedProducts, setRelatedProducts] = useState([])

  // Fetch all products and find the one matching the id
  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true)
      try {
        // Fetch all products (first page with many items)
        const productsData = await apiService.getProducts(1, 100)
        
        // Find the product with matching id
        const foundProduct = productsData.find(p => p.id === parseInt(id))
        
        if (foundProduct) {
          setProduct(foundProduct)
          
          // Build images array
          const images = []
          if (foundProduct.imageUrl) {
            images.push(foundProduct.imageUrl)
          }
          if (foundProduct.image) {
            images.push(foundProduct.image)
          }
          // Add placeholder if no images
          if (images.length === 0) {
            images.push("https://via.placeholder.com/600x600?text=No+Image")
          }
          
          setProductImages(images)
          
          // Get related products (same category, different id)
          const related = productsData
            .filter(p => p.category === foundProduct.category && p.id !== foundProduct.id)
            .slice(0, 4)
          setRelatedProducts(related)
        } else {
          // Product not found
          toast.error('Product not found')
          navigate('/shop')
        }
      } catch (error) {
        console.error("Error fetching product:", error)
        toast.error('Failed to load product')
        navigate('/shop')
      } finally {
        setLoading(false)
      }
    }
    
    if (id) {
      fetchProduct()
    }
    
    // Check if product is in wishlist
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]')
    setIsWishlisted(wishlist.some(item => item.id === parseInt(id)))
  }, [id, navigate])

  const renderStars = (rating) => {
    if (!rating) return null
    
    return (
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-rose-500 text-rose-500' : 'text-gray-300'}`} 
          />
        ))}
      </div>
    )
  }

  const discount = product?.originalPrice && product?.price 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted)
    
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]')
    
    if (!isWishlisted) {
      wishlist.push(product)
      localStorage.setItem('wishlist', JSON.stringify(wishlist))
      toast.success(`${product.name} added to wishlist!`, {
        icon: '❤️',
        duration: 2000,
        style: {
          background: '#FFFFFF',
          color: '#b76e79',
          border: '1px solid #b76e79',
          borderRadius: '12px',
        },
      })
    } else {
      const updatedWishlist = wishlist.filter(item => item.id !== product.id)
      localStorage.setItem('wishlist', JSON.stringify(updatedWishlist))
      toast.success(`${product.name} removed from wishlist`, {
        icon: '💔',
        duration: 2000,
        style: {
          background: '#FFFFFF',
          color: '#b76e79',
          border: '1px solid #b76e79',
          borderRadius: '12px',
        },
      })
    }
    
    window.dispatchEvent(new Event('wishlistUpdated'))
  }

  const handleAddToCart = () => {
    if (!product) return
    
    const cartItem = {
      ...product,
      quantity: quantity
    }
    
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existingIndex = cart.findIndex(item => item.id === product.id)
    
    if (existingIndex >= 0) {
      cart[existingIndex].quantity += quantity
    } else {
      cart.push(cartItem)
    }
    
    localStorage.setItem('cart', JSON.stringify(cart))
    
    toast.success(`${product.name} added to cart!`, {
      icon: '🛍️',
      duration: 2000,
      style: {
        background: '#FFFFFF',
        color: '#b76e79',
        border: '1px solid #b76e79',
        borderRadius: '12px',
      },
    })
  }

  const handleShare = async () => {
    const shareData = {
      title: product.name,
      text: product.description || 'Beautiful jewelry piece',
      url: window.location.href,
    }
    
    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch (err) {
        console.log('Error sharing:', err)
      }
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard!')
    }
  }

  // Show loading skeleton
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="bg-gray-200 rounded-2xl aspect-square animate-pulse"></div>
              <div className="grid grid-cols-4 gap-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="bg-gray-200 rounded-lg aspect-square animate-pulse"></div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="h-8 w-3/4 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-4 w-32 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-6 w-48 bg-gray-200 rounded animate-pulse"></div>
              <div className="space-y-2">
                <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
                <div className="h-4 w-5/6 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-4 w-4/6 bg-gray-200 rounded animate-pulse"></div>
              </div>
              <div className="h-10 w-32 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-12 w-full bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <div className="mb-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <button onClick={() => navigate('/')} className="hover:text-rose-500 transition-colors">Home</button>
            <span>/</span>
            <button onClick={() => navigate('/shop')} className="hover:text-rose-500 transition-colors">Shop</button>
            <span>/</span>
            <span className="text-gray-800">{product.name}</span>
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative bg-gray-50 rounded-2xl overflow-hidden group">
              <img 
                src={productImages[selectedImage]} 
                alt={product.name} 
                className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/600x600?text=No+Image"
                }}
              />
              {discount > 0 && (
                <span className="absolute top-4 left-4 bg-rose-500 text-white text-xs px-2 py-1 rounded-full">
                  -{discount}%
                </span>
              )}
              <button 
                onClick={handleShare}
                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:bg-rose-500 hover:text-white transition-all duration-300"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
            
            {/* Thumbnail Images */}
            {productImages.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {productImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                      selectedImage === idx ? 'border-rose-500 shadow-md' : 'border-transparent hover:border-rose-300'
                    }`}
                  >
                    <img 
                      src={img} 
                      alt={`${product.name} view ${idx + 1}`} 
                      className="w-full aspect-square object-cover"
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/150x150?text=No+Image"
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              {product.category && (
                <p className="text-sm text-rose-500 uppercase tracking-wider mb-2">
                  {product.category}
                </p>
              )}
              
              <h1 className="text-3xl md:text-4xl font-light mb-3">{product.name}</h1>
              
              {product.rating && (
                <div className="flex items-center gap-3 mb-4">
                  {renderStars(product.rating)}
                  {product.reviews !== undefined && product.reviews > 0 && (
                    <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
                  )}
                </div>
              )}
              
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-semibold text-gray-900">
                  ₹{product.price?.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-gray-400 line-through text-lg">
                      ₹{product.originalPrice.toLocaleString()}
                    </span>
                    <span className="text-sm text-green-600">
                      Save ₹{(product.originalPrice - product.price).toLocaleString()}
                    </span>
                  </>
                )}
              </div>
            </div>

            {product.description && (
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            )}

            {/* Product Details */}
            <div className="border-t border-gray-100 pt-4 space-y-2">
              {product.sku && (
                <p className="text-sm text-gray-500">
                  <span className="font-medium">SKU:</span> {product.sku}
                </p>
              )}
              {product.metal_type && (
                <p className="text-sm text-gray-500">
                  <span className="font-medium">Metal Type:</span> {product.metal_type}
                </p>
              )}
              {product.purity && (
                <p className="text-sm text-gray-500">
                  <span className="font-medium">Purity:</span> {product.purity}
                </p>
              )}
              {product.net_weight && (
                <p className="text-sm text-gray-500">
                  <span className="font-medium">Weight:</span> {product.net_weight} g
                </p>
              )}
            </div>

            {/* Quantity */}
            <div>
              <span className="text-sm font-medium block mb-2">Quantity</span>
              <div className="flex items-center border border-gray-200 rounded-full w-32 overflow-hidden">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  -
                </button>
                <span className="flex-1 text-center font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)} 
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4">
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-gray-900 text-white rounded-full py-3 font-medium hover:bg-rose-500 transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Add to Cart
              </button>
              <button 
                onClick={handleWishlist} 
                className="w-12 h-12 border-2 border-gray-200 rounded-full flex items-center justify-center hover:border-rose-500 hover:text-rose-500 transition-all duration-300 hover:scale-105"
              >
                <Heart className={`w-5 h-5 transition-all ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>
            </div>

            {/* Features */}
            <div className="border-t border-gray-100 pt-6 grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <Truck className="w-4 h-4 text-rose-500" />
                Free Shipping over ₹50,000
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <RotateCcw className="w-4 h-4 text-rose-500" />
                30-Day Returns
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Shield className="w-4 h-4 text-rose-500" />
                Authenticity Guaranteed
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Gift className="w-4 h-4 text-rose-500" />
                Gift Box Included
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-light mb-6 text-center">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <div 
                  key={relatedProduct.id}
                  onClick={() => navigate(`/product/${relatedProduct.id}`)}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={relatedProduct.imageUrl || relatedProduct.image} 
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/400x400?text=No+Image"
                      }}
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-gray-800 mb-1">{relatedProduct.name}</h3>
                    <p className="text-rose-500 font-semibold">₹{relatedProduct.price?.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductDetail