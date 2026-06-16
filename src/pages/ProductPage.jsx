import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Heart, Share2, Star, Minus, Plus, ArrowRight, ShoppingBag, Check, Truck, RotateCcw, Shield, Gem, Sparkles, Flame, BarChart3 } from "lucide-react";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";
import { apiService } from "../services/api";
import toast from 'react-hot-toast';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [mainImage, setMainImage] = useState(0);
  const [productImages, setProductImages] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isTrendingProduct, setIsTrendingProduct] = useState(false);
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();

  // Get the previous page from localStorage or sessionStorage
  const [previousPath, setPreviousPath] = useState(null);

  useEffect(() => {
    // Store the previous path when component mounts
    const prevPath = sessionStorage.getItem('previousPath');
    if (prevPath) {
      setPreviousPath(prevPath);
    }
  }, []);

  // Fetch product from API
  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        // Use the new getProductById method
        const foundProduct = await apiService.getProductById(id);
        
        if (foundProduct) {
          setProduct(foundProduct);
          setIsTrendingProduct(foundProduct.isTrending || false);
          
          // Build images array
          const images = [];
          if (foundProduct.imageUrl) {
            images.push(foundProduct.imageUrl);
          }
          if (foundProduct.image) {
            images.push(foundProduct.image);
          }
          
          // Add placeholder if no images
          if (images.length === 0) {
            images.push("https://placehold.co/600x600?text=No+Image");
          }
          
          setProductImages(images);
          
          // Get related products (same category, different id)
          const allProducts = await apiService.getProducts(1, 100);
          const related = allProducts
            .filter(p => (p.category === foundProduct.category || p.metal_type === foundProduct.metal_type) && p.id !== foundProduct.id)
            .slice(0, 4);
          setRelatedProducts(related);
        } else {
          toast.error('Product not found');
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        toast.error('Failed to load product');
      } finally {
        setLoading(false);
      }
    };
    
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const sizes = ["XS", "S", "M", "L", "XL"];
  const discount = product?.originalPrice && product?.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const renderStars = (rating) => {
    if (!rating) return null;
    
    return (
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"}`}
          />
        ))}
      </div>
    );
  };

  const handleWishlist = () => {
    if (!product) return;
    
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      toast.success(`${product.name} removed from wishlist`, {
        icon: '💔',
        duration: 2000,
        style: {
          background: '#FFFFFF',
          color: '#b76e79',
          border: '1px solid #b76e79',
          borderRadius: '12px',
        },
      });
    } else {
      addToWishlist(product);
      toast.success(`${product.name} added to wishlist!`, {
        icon: '❤️',
        duration: 2000,
        style: {
          background: '#FFFFFF',
          color: '#b76e79',
          border: '1px solid #b76e79',
          borderRadius: '12px',
        },
      });
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    
    if (sizes.length > 0 && !selectedSize) {
      toast.error('Please select a size', {
        icon: '⚠️',
        duration: 2000,
      });
      return;
    }
    
    addToCart({ ...product, selectedSize }, quantity);
    toast.success(`${quantity} × ${product.name} added to cart!`, {
      icon: '🛍️',
      duration: 2000,
      style: {
        background: '#FFFFFF',
        color: '#b76e79',
        border: '1px solid #b76e79',
        borderRadius: '12px',
      },
    });
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Product link copied to clipboard!', {
        icon: '📋',
        duration: 2000,
      });
    } catch (err) {
      console.error('Failed to copy: ', err);
      toast.error('Failed to copy link', {
        icon: '❌',
        duration: 2000,
      });
    }
  };

  const handleBackNavigation = () => {
    // If coming from trending page or product is trending, go back to trending
    if (isTrendingProduct || (previousPath && previousPath.includes('/trending'))) {
      navigate('/trending');
    } else {
      navigate('/shop');
    }
  };

  // Loading state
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
              <div className="h-8 w-24 bg-gray-200 rounded-full animate-pulse"></div>
              <div className="h-10 w-3/4 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-4 w-32 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-8 w-48 bg-gray-200 rounded animate-pulse"></div>
              <div className="space-y-2">
                <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
                <div className="h-4 w-5/6 bg-gray-200 rounded animate-pulse"></div>
              </div>
              <div className="h-20 w-full bg-gray-200 rounded animate-pulse"></div>
              <div className="h-12 w-32 bg-gray-200 rounded-full animate-pulse"></div>
              <div className="h-14 w-full bg-gray-200 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Product not found
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-gray-50">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-24 h-24 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Gem className="w-12 h-12 text-rose-500" />
          </div>
          <h2 className="text-2xl font-light mb-2">Product Not Found</h2>
          <p className="text-gray-500 mb-6">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-full hover:bg-amber-500 transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Back Button - Dynamic based on product type */}
        <button
          onClick={handleBackNavigation}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-amber-500 transition-all duration-300 mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> 
          {isTrendingProduct ? 'Back to Trending' : 'Back to Shop'}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden shadow-lg">
              <img
                src={productImages[mainImage]}
                alt={product.name}
                className="w-full aspect-square object-cover transition-transform duration-500 hover:scale-105"
                onError={(e) => {
                  e.target.src = "https://placehold.co/600x600?text=No+Image";
                }}
              />
              {discount > 0 && (
                <span className="absolute top-4 left-4 bg-rose-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-lg">
                  -{discount}%
                </span>
              )}
              
              {/* Trending Badge for trending products */}
              {isTrendingProduct && (
                <div className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-lg flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  <span>Trending #{product.rank || 'Hot'}</span>
                </div>
              )}
              
              {product.isNew && !isTrendingProduct && (
                <span className="absolute top-4 right-4 bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-lg">
                  New
                </span>
              )}
              
              {/* Sold Count Badge for trending products */}
              {isTrendingProduct && product.total_quantity_sold > 0 && (
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm text-white text-xs font-medium px-2 py-1 rounded-full shadow-lg flex items-center gap-1">
                  <BarChart3 className="w-3 h-3" />
                  <span>{product.total_quantity_sold} sold</span>
                </div>
              )}
              
              <button 
                onClick={handleShare}
                className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-full p-2 shadow-md hover:bg-amber-500 hover:text-white transition-all duration-300"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
            
            {/* Thumbnails */}
            {productImages.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {productImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setMainImage(idx)}
                    className={`rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      mainImage === idx ? "border-amber-500 shadow-lg scale-105" : "border-gray-200 hover:border-amber-300"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`View ${idx + 1}`}
                      className="w-full aspect-square object-cover"
                      onError={(e) => {
                        e.target.src = "https://placehold.co/150x150?text=No+Image";
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Trending Badge Label */}
            {isTrendingProduct && (
              <div className="inline-flex items-center gap-1 bg-gradient-to-r from-amber-50 to-orange-50 rounded-full px-3 py-1 text-xs text-amber-600 w-fit border border-amber-200">
                <Flame className="w-3 h-3" />
                <span>Trending Product • #{product.rank || 'Popular'}</span>
              </div>
            )}
            
            {/* Category */}
            {product.category && (
              <div className="inline-flex items-center gap-1 bg-amber-50 rounded-full px-3 py-1 text-xs text-amber-600 w-fit">
                <Gem className="w-3 h-3" />
                {product.category}
              </div>
            )}

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-light mb-2">{product.name}</h1>
            
            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-3">
                {renderStars(product.rating)}
                {product.reviews > 0 && (
                  <span className="text-sm text-gray-400">
                    ({product.reviews} customer reviews)
                  </span>
                )}
              </div>
            )}
            
            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-3xl font-semibold text-gray-900">
                ₹{product.price?.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-gray-400 line-through">
                    ₹{product.originalPrice?.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm text-green-600 font-medium">
                    Save ₹{(product.originalPrice - product.price).toLocaleString('en-IN')}
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            {product.description && (
              <p className="text-gray-500 leading-relaxed border-l-4 border-amber-200 pl-4 italic">
                {product.description}
              </p>
            )}

            {/* Product Details */}
            {(product.metal_type || product.purity || product.net_weight || product.sku) && (
              <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                {product.sku && (
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">SKU:</span> {product.sku}
                  </p>
                )}
                {product.metal_type && (
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Metal Type:</span> {product.metal_type}
                  </p>
                )}
                {product.purity && (
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Purity:</span> {product.purity}
                  </p>
                )}
                {product.net_weight && (
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Weight:</span> {product.net_weight} g
                  </p>
                )}
                {isTrendingProduct && product.design_code && (
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Design Code:</span> {product.design_code}
                  </p>
                )}
              </div>
            )}

            {/* Size Selection - Only show if sizes exist */}
            {sizes.length > 0 && (
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Select Size</span>
                  <button className="text-xs text-amber-500 hover:text-amber-600 transition-colors">
                    Size Guide →
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                        selectedSize === size 
                          ? "border-amber-500 bg-amber-50 text-amber-600" 
                          : "border-gray-200 hover:border-amber-300 text-gray-600"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <span className="text-sm font-medium text-gray-700 block mb-2">Quantity</span>
              <div className="flex items-center border-2 border-gray-200 rounded-full w-32 overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="flex-1 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4 pt-2">
              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-gray-900 text-white px-6 py-3 rounded-full font-medium hover:bg-amber-500 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 group"
                >
                  <ShoppingBag className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  Add to Cart
                </button>

                <button
                  onClick={handleWishlist}
                  className="w-12 h-12 border-2 border-gray-200 rounded-full flex items-center justify-center hover:border-amber-500 hover:bg-amber-50 transition-all duration-300 group"
                >
                  <Heart
                    className={`w-5 h-5 transition-all duration-300 ${
                      isInWishlist(product.id)
                        ? "fill-amber-500 text-amber-500"
                        : "text-gray-500 group-hover:text-amber-500"
                    }`}
                  />
                </button>
              </div>

              {/* Inquire Button */}
              <Link
                to="/inquiry"
                state={{ product: product }}
                className="w-full bg-transparent border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-full font-medium hover:border-amber-500 hover:text-amber-500 hover:bg-amber-50 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span>Inquire Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Features */}
            <div className="border-t border-gray-100 pt-6 grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2 text-gray-500 group hover:text-amber-500 transition-colors">
                <Truck className="w-4 h-4 group-hover:scale-110 transition-transform" />
                Free Shipping over ₹50,000
              </div>
              <div className="flex items-center gap-2 text-gray-500 group hover:text-amber-500 transition-colors">
                <RotateCcw className="w-4 h-4 group-hover:scale-110 transition-transform" />
                30-Day Easy Returns
              </div>
              <div className="flex items-center gap-2 text-gray-500 group hover:text-amber-500 transition-colors">
                <Shield className="w-4 h-4 group-hover:scale-110 transition-transform" />
                Authenticity Guaranteed
              </div>
              <div className="flex items-center gap-2 text-gray-500 group hover:text-amber-500 transition-colors">
                <Sparkles className="w-4 h-4 group-hover:scale-110 transition-transform" />
                Luxury Gift Box
              </div>
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 rounded-full px-3 py-1 w-fit">
              <Check className="w-3 h-3" />
              {product.inStock ? "In Stock • Ready to Ship" : "Out of Stock"}
            </div>
            
            {/* Trending Stats (if trending product) */}
            {isTrendingProduct && product.total_quantity_sold > 0 && (
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-100">
                <p className="text-sm text-amber-800 flex items-center gap-2">
                  <Flame className="w-4 h-4" />
                  <span className="font-semibold">Trending Stats:</span>
                  <span>{product.total_quantity_sold} units sold • #{product.rank || 'Popular'} in trending</span>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-light mb-2">
                You May Also Like
              </h2>
              <p className="text-gray-500">Discover more pieces from our collection</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  to={`/product/${relatedProduct.id}`}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="aspect-square overflow-hidden bg-gray-100">
                    <img 
                      src={relatedProduct.imageUrl || relatedProduct.image || "https://placehold.co/400x400?text=No+Image"} 
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = "https://placehold.co/400x400?text=No+Image";
                      }}
                    />
                  </div>
                  <div className="p-4">
                    {relatedProduct.category && (
                      <p className="text-xs text-amber-500 uppercase tracking-wider mb-1">
                        {relatedProduct.category}
                      </p>
                    )}
                    <h3 className="font-medium text-gray-800 mb-1 line-clamp-1">
                      {relatedProduct.name}
                    </h3>
                    <p className="text-amber-500 font-semibold">
                      ₹{relatedProduct.price?.toLocaleString('en-IN')}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default ProductPage;