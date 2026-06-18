// src/pages/TrendingPage.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Flame,
  Sparkles,
  ArrowRight,
  Grid3x3,
  LayoutList,
  ChevronDown,
  Search,
  X,
  SlidersHorizontal,
  TrendingUp,
  Star,
  Heart,
  Eye,
  ShoppingBag,
  BarChart3,
  Package,
  Users,
  ShoppingCart,
  DollarSign,
} from "lucide-react";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";
import { apiService } from "../services/api";
import toast from "react-hot-toast";
import ProductCard from "../components/shop/ProductCard"; // ✅ unified card

const TrendingPage = () => {
  const [trendingData, setTrendingData] = useState({
    products: [],
    summary: null,
    filters: null,
  });
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("trending");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  // ─── Fetch data ──────────────────────────────────────────
  useEffect(() => {
    const fetchTrending = async () => {
      setLoading(true);
      try {
        const data = await apiService.getTrendingProducts();
        setTrendingData(data);
        setFilteredProducts(data.products || []);
      } catch (error) {
        console.error("Error fetching trending products:", error);
        setTrendingData({ products: [], summary: null, filters: null });
        setFilteredProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTrending();
  }, []);

  // ─── Filter & sort ──────────────────────────────────────
  useEffect(() => {
    let filtered = [...(trendingData.products || [])];

    if (searchQuery) {
      filtered = filtered.filter(
        (product) =>
          product.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.metal_type?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
        break;
      case "price-high":
        filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
      case "popularity":
        filtered.sort((a, b) => (b.total_quantity_sold || 0) - (a.total_quantity_sold || 0));
        break;
      case "revenue":
        filtered.sort((a, b) => (b.total_revenue || 0) - (a.total_revenue || 0));
        break;
      default:
        filtered.sort((a, b) => (a.rank || 999) - (b.rank || 999));
    }

    setFilteredProducts(filtered);
  }, [searchQuery, sortBy, trendingData.products]);

  // ─── Handlers ────────────────────────────────────────────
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

  const clearFilters = () => {
    setSearchQuery("");
    setSortBy("trending");
  };

  const renderStars = (rating) => {
    if (!rating) return null;
    return (
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i < Math.floor(rating) ? "fill-amber-500 text-amber-500" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  const { summary, filters } = trendingData;

  // ─── Loading skeleton ────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="h-8 w-32 bg-gray-200 rounded-full mx-auto mb-4 animate-pulse"></div>
            <div className="h-10 w-64 bg-gray-200 rounded mx-auto mb-3 animate-pulse"></div>
            <div className="h-5 w-96 bg-gray-200 rounded mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm">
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
      </div>
    );
  }

  // ─── Main Render ─────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header & Stats (unchanged) */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-50 to-orange-50 text-amber-600 text-sm font-medium mb-4">
            <Flame className="w-4 h-4" />
            <span>{filters?.period || "HOT RIGHT NOW"}</span>
            <Sparkles className="w-4 h-4" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mb-3">
            Trending{" "}
            <span className="font-semibold bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
              Products
            </span>
          </h1>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto"></div>
          <p className="text-gray-500 mt-4 max-w-md mx-auto">
            {filters?.period
              ? `Most popular items in the ${filters.period.toLowerCase()}`
              : "Discover what everyone's talking about"}
          </p>
        </div>

        {summary && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 bg-amber-100 rounded-full mb-2">
                <Package className="w-5 h-5 text-amber-600" />
              </div>
              <p className="text-2xl font-bold text-gray-800">{summary.total_items_sold}</p>
              <p className="text-xs text-gray-500">Items Sold</p>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 bg-green-100 rounded-full mb-2">
                <ShoppingCart className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-gray-800">{summary.total_transactions}</p>
              <p className="text-xs text-gray-500">Transactions</p>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 bg-purple-100 rounded-full mb-2">
                <DollarSign className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-gray-800">
                ₹{summary.total_revenue.toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-gray-500">Total Revenue</p>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 bg-blue-100 rounded-full mb-2">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-gray-800">
                ₹{Math.round(summary.average_order_value).toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-gray-500">Avg. Order Value</p>
            </div>
          </div>
        )}

        {/* Search & Filters (unchanged) */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search trending products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-12 py-3 bg-white border border-gray-200 rounded-xl focus:border-amber-500 focus:ring-2 focus:ring-amber-100 outline-none transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filter & Sort
            </button>

            <div className="flex items-center gap-3 ml-auto">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 pr-8 text-sm cursor-pointer focus:border-amber-500 outline-none"
                >
                  <option value="trending">By Ranking</option>
                  <option value="popularity">Most Popular (Units Sold)</option>
                  <option value="revenue">Highest Revenue</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>

              <div className="flex border border-gray-200 rounded-lg overflow-hidden bg-white">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 px-3 transition-all ${viewMode === "grid" ? "bg-amber-500 text-white" : "hover:bg-gray-50"}`}
                >
                  <Grid3x3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 px-3 transition-all ${viewMode === "list" ? "bg-amber-500 text-white" : "hover:bg-gray-50"}`}
                >
                  <LayoutList className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Products count */}
        <div className="mb-4">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-700">{filteredProducts.length}</span>{" "}
            trending products
          </p>
        </div>

        {/* ─── Products – Grid & List ───────────────────────── */}
        {filteredProducts.length > 0 ? (
          viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product, idx) => {
                // Enrich product for ProductCard
                const enriched = {
                  ...product,
                  isTrending: true,
                  rank: product.rank || idx + 1,
                  category: product.metal_type || "Jewelry",
                  rating: 4.8,
                  reviews: product.total_orders || 0,
                };

                return (
                  <ProductCard
                    key={product.id}
                    product={enriched}
                    onAddToCart={handleAddToCart}
                    onAddToWishlist={handleAddToWishlist}
                    isInWishlist={isInWishlist(product.id)}
                    onProductClick={() => {
                      // ✅ Mark that we came from Trending
                      sessionStorage.setItem("previousPath", "/trending");
                    }}
                  />
                );
              })}
            </div>
          ) : (
            // ─── List View (custom horizontal layout) ──────
            <div className="space-y-4">
              {filteredProducts.map((product, idx) => (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="flex gap-4">
                    <div className="relative w-24 h-24 flex-shrink-0">
                      <img
                        src={product.imageUrl || "/placeholder-image.png"}
                        alt={product.name}
                        className="w-full h-full object-cover rounded-lg"
                        onError={(e) => {
                          e.target.src = "https://placehold.co/100x100?text=No+Image";
                        }}
                      />
                      <div className="absolute -top-2 -left-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Flame className="w-2 h-2" />
                        <span>#{product.rank || idx + 1}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-rose-500 uppercase tracking-wider mb-1">
                        {product.metal_type || "Jewelry"}
                      </p>
                      <Link to={`/product/${product.id}`}>
                        <h3 className="font-semibold text-gray-800 hover:text-rose-500 transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-2 mt-1">
                        {renderStars(4.8)}
                        <span className="text-xs text-gray-400">
                          ({product.total_orders || 0} orders)
                        </span>
                      </div>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-xl font-semibold text-gray-900">
                          ₹{product.price?.toLocaleString("en-IN")}
                        </span>
                        {product.total_quantity_sold > 0 && (
                          <span className="text-xs text-green-600 flex items-center gap-1">
                            <BarChart3 className="w-3 h-3" />
                            {product.total_quantity_sold} sold
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm hover:bg-rose-500 transition-all duration-300 flex items-center gap-2"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        Add to Cart
                      </button>
                      <button
                        onClick={() => handleAddToWishlist(product)}
                        className="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:border-rose-500 hover:text-rose-500 transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            isInWishlist(product.id) ? "fill-rose-500 text-rose-500" : ""
                          }`}
                        />
                        Wishlist
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          // Empty state
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-amber-50 rounded-full mb-4">
              <Flame className="w-10 h-10 text-amber-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No trending products found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your search or check back later</p>
            <button
              onClick={clearFilters}
              className="px-6 py-2.5 bg-amber-500 text-white rounded-full hover:bg-amber-600 transition-all duration-300"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Back to Top */}
        {filteredProducts.length > 10 && (
          <div className="text-center mt-12">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-full hover:border-amber-500 hover:text-amber-500 transition-all duration-300"
            >
              <ArrowRight className="w-4 h-4 rotate-[-90deg]" />
              Back to Top
            </button>
          </div>
        )}
      </div>

      {/* Mobile Filter Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl animate-slide-in border-l border-gray-200">
            <div className="flex items-center justify-between p-5 border-b border-gray-200">
              <h3 className="font-semibold text-gray-800">Filter & Sort</h3>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-5">
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setMobileFiltersOpen(false);
                }}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-amber-500 outline-none"
              >
                <option value="trending">By Ranking</option>
                <option value="popularity">Most Popular (Units Sold)</option>
                <option value="revenue">Highest Revenue</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slideIn 0.3s ease-out forwards;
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

export default TrendingPage;