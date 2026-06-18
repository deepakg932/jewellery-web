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
} from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { useWishlist } from "../../hooks/useWishlist";
import { apiService } from "../../services/api";
import toast from "react-hot-toast";
import ProductCard from "../shop/ProductCard"; // ✅ import unified ProductCard

const TrendingProducts = () => {
  const [trendingData, setTrendingData] = useState({
    products: [],
    summary: null,
  });
  const [loading, setLoading] = useState(true);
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

        {/* ✅ Products Grid – using ProductCard */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map((product, index) => {
            // Mark as trending for the ProductCard
            const enrichedProduct = {
              ...product,
              isTrending: true,   // ensures trending badge appears
              rank: product.rank || index + 1,
              category: product.metal_type || "Jewelry",
              rating: 4.8,
              reviews: product.total_orders || 0,
            };

            return (
              <ProductCard
                key={product.id}
                product={enrichedProduct}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
                isInWishlist={isInWishlist(product.id)}
                onProductClick={() => {
                  // 📌 Set sessionStorage so ProductPage knows we came from trending
                  sessionStorage.setItem('previousPath', '/trending');
                }}
              />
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