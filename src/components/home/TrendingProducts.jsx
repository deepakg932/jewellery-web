// src/components/home/TrendingProducts.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  TrendingUp,
  Sparkles,
  ArrowRight,
  Flame,
  Star,
  Eye,
  Heart,
  ShoppingBag,
  BarChart3,
  Package,
  IndianRupee,
} from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { useWishlist } from "../../hooks/useWishlist";
import { apiService } from "../../services/api";
import toast from "react-hot-toast";

const TrendingProducts = () => {
  const [trendingData, setTrendingData] = useState({
    products: [],
    summary: null,
  });
  const [loading, setLoading] = useState(true);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  // Fetch real trending products from API
  useEffect(() => {
    const fetchTrending = async () => {
      setLoading(true);
      try {
        const data = await apiService.getTrendingProducts();
        console.log("Trending data received:", data);
        setTrendingData(data);
      } catch (error) {
        console.error("Error fetching trending products:", error);
        setTrendingData({ products: [], summary: null });
      } finally {
        setLoading(false);
      }
    };

    fetchTrending();
  }, []);

  const { products, summary } = trendingData;
  // Take only first 8 for homepage section
  const displayProducts = products.slice(0, 8);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`, {
      icon: "🛍️",
      duration: 2000,
      style: {
        background: "#FFFFFF",
        color: "#b76e79",
        border: "1px solid #b76e79",
        borderRadius: "12px",
      },
    });
  };

  const handleAddToWishlist = (product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      toast.success(`${product.name} removed from wishlist`, {
        icon: "💔",
        duration: 2000,
      });
    } else {
      addToWishlist(product);
      toast.success(`${product.name} added to wishlist!`, {
        icon: "❤️",
        duration: 2000,
      });
    }
  };

  const renderStars = (rating) => {
    if (!rating) return null;
    return (
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i < Math.floor(rating)
                ? "fill-amber-500 text-amber-500"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  // Loading skeleton
  if (loading) {
    return (
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="h-8 w-32 bg-gray-200 rounded-full mx-auto mb-4 animate-pulse"></div>
            <div className="h-10 w-64 bg-gray-200 rounded mx-auto mb-4 animate-pulse"></div>
            <div className="h-5 w-96 bg-gray-200 rounded mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden shadow-sm"
              >
                <div className="aspect-square bg-gray-200 animate-pulse"></div>
                <div className="p-5 space-y-3">
                  <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-5 w-32 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (displayProducts.length === 0) {
    return null;
  }

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 text-amber-600 text-xs font-medium mb-4">
            <Flame className="w-4 h-4" />
            <span>HOT RIGHT NOW</span>
            <Sparkles className="w-4 h-4" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mb-3">
            Trending{" "}
            <span className="font-semibold bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
              Products
            </span>
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto"></div>
          <p className="text-gray-500 mt-4 max-w-md mx-auto">
            {summary?.period
              ? `Most popular items in the ${summary.period.toLowerCase()}`
              : "Discover what everyone's talking about"}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map((product, index) => {
            const isHovered = hoveredProduct === product.id;
            // Use real rank from API
            const rank = product.rank || index + 1;

            return (
              <div
                key={product.id}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
                style={{
                  animation: `fadeInUp 0.5s ease-out ${index * 0.1}s forwards`,
                  opacity: 0,
                }}
              >
                {/* Trending Badge with Rank */}
                <div className="absolute top-3 left-3 z-20 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  <span>#{rank} Trending</span>
                </div>

                {/* Sold Count Badge */}
                {product.total_quantity_sold > 0 && (
                  <div className="absolute top-3 right-3 z-20 bg-black/70 backdrop-blur-sm text-white text-xs font-medium px-2 py-1 rounded-full shadow-lg flex items-center gap-1">
                    <BarChart3 className="w-3 h-3" />
                    <span>{product.total_quantity_sold} sold</span>
                  </div>
                )}

                {/* Image Container */}
                <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                  <div className="relative aspect-square overflow-hidden">
                    <Link to={`/product/${product.id}`}>
                      <img
                        src={product.imageUrl || "/placeholder-image.png"}
                        alt={product.name}
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                        onError={(e) => {
                          e.target.src =
                            "https://placehold.co/600x600?text=No+Image";
                        }}
                      />
                    </Link>
                  </div>

                  {/* Quick Actions Overlay */}
                  <div
                    className={`absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center gap-3 transition-all duration-500 z-20 ${
                      isHovered ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
                  >
                    <button
                      onClick={() => handleAddToWishlist(product)}
                      className="p-3 bg-white rounded-full hover:bg-rose-500 hover:text-white transition-all duration-300 transform hover:scale-110 shadow-lg"
                      title={
                        isInWishlist(product.id)
                          ? "Remove from Wishlist"
                          : "Add to Wishlist"
                      }
                    >
                      <Heart
                        className={`w-5 h-5 transition-all ${
                          isInWishlist(product.id)
                            ? "fill-rose-500 text-rose-500"
                            : ""
                        }`}
                      />
                    </button>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="p-3 bg-white rounded-full hover:bg-rose-500 hover:text-white transition-all duration-300 transform hover:scale-110 shadow-lg"
                      title="Add to Cart"
                    >
                      <ShoppingBag className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-5">
                  {/* Metal Type as Category */}
                  {product.metal_type && (
                    <p className="text-xs text-rose-500 uppercase tracking-wider mb-1">
                      {product.metal_type}
                    </p>
                  )}

                  {/* Product Name */}
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-medium text-gray-800 mb-2 line-clamp-1 hover:text-rose-500 transition-colors">
                      {product.name}
                    </h3>
                  </Link>

                  {/* Rating (Static as API doesn't provide, but keeping UI consistent) */}
                  <div className="flex items-center gap-2 mb-3">
                    {renderStars(4.8)}
                    <span className="text-xs text-gray-400">
                      ({product.total_orders || 0} orders)
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl font-semibold text-gray-900">
                      ₹{product.price?.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 bg-gray-900 text-white rounded-xl py-2.5 text-sm font-medium hover:bg-rose-500 transition-all duration-300 flex items-center justify-center gap-2 group"
                    >
                      <ShoppingBag className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      Add to Cart
                    </button>

                    <Link
                      className="px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm font-medium hover:border-rose-400 hover:text-rose-500 transition-all duration-300 flex items-center justify-center gap-1"
                      to={`/product/${product.id}`}
                    >
                      View Details
                    </Link>
                  </div>
                  {/* Add to Cart Button */}
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            to="/trending"
            className="inline-flex items-center gap-2 px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-full hover:border-rose-500 hover:text-rose-500 hover:bg-rose-50 transition-all duration-300 group"
          >
            <span>View All Trending Products</span>
            <TrendingUp className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default TrendingProducts;
