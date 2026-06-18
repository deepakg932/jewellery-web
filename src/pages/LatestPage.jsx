import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  Grid3x3,
  LayoutList,
  ChevronDown,
  Search,
  X,
  SlidersHorizontal,
  Clock,
  Package,
  ShoppingBag,
} from "lucide-react";
import ProductCard from "../components/shop/ProductCard";
import { useWishlist } from "../hooks/useWishlist";
import { apiService } from "../services/api";
import toast from "react-hot-toast";

const LatestPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();

  useEffect(() => {
    const fetchLatest = async () => {
      setLoading(true);
      try {
        const data = await apiService.getLatestProducts(1, 100);
        setProducts(data.products || []);
        setFilteredProducts(data.products || []);
      } catch (error) {
        console.error("Error fetching latest products:", error);
        setProducts([]);
        setFilteredProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchLatest();
  }, []);

  useEffect(() => {
    let filtered = [...products];

    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.metal_type?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
        break;
      case "price-high":
        filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
      case "newest":
      default:
        filtered.sort((a, b) => (b.id || 0) - (a.id || 0));
        break;
    }

    setFilteredProducts(filtered);
  }, [searchQuery, sortBy, products]);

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
    setSortBy("newest");
  };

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
            {[1,2,3,4,5,6,7,8].map(i => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm">
                <div className="aspect-square bg-gray-200 animate-pulse"></div>
                <div className="p-5 space-y-3">
                  <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-5 w-32 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-600 text-sm font-medium mb-4">
            <Clock className="w-4 h-4" />
            <span>FRESH ARRIVALS</span>
            <Sparkles className="w-4 h-4" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mb-3">
            Latest{" "}
            <span className="font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Products
            </span>
          </h1>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto"></div>
          <p className="text-gray-500 mt-4 max-w-md mx-auto">
            Explore our newest additions to the collection
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search latest products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-12 py-3 bg-white border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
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
                  className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 pr-8 text-sm cursor-pointer focus:border-blue-500 outline-none"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>

              <div className="flex border border-gray-200 rounded-lg overflow-hidden bg-white">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 px-3 transition-all ${viewMode === "grid" ? "bg-blue-500 text-white" : "hover:bg-gray-50"}`}
                >
                  <Grid3x3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 px-3 transition-all ${viewMode === "list" ? "bg-blue-500 text-white" : "hover:bg-gray-50"}`}
                >
                  <LayoutList className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-500">
            Showing <span className="font-semibold text-gray-700">{filteredProducts.length}</span> latest products
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToWishlist={handleAddToWishlist}
                  isInWishlist={isInWishlist(product.id)}
                  onProductClick={() => sessionStorage.setItem('previousPath', '/latest')}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-lg transition-all duration-300 group">
                  <div className="flex gap-4">
                    <div className="relative w-24 h-24 flex-shrink-0">
                      <img
                        src={product.imageUrl || "/placeholder-image.png"}
                        alt={product.name}
                        className="w-full h-full object-cover rounded-lg"
                        onError={(e) => { e.target.src = "https://placehold.co/100x100?text=No+Image"; }}
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-blue-500 uppercase tracking-wider mb-1">
                        {product.metal_type || "Jewelry"}
                      </p>
                      <Link to={`/product/${product.id}`} onClick={() => sessionStorage.setItem('previousPath', '/latest')}>
                        <h3 className="font-semibold text-gray-800 hover:text-blue-500 transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-xl font-semibold text-gray-900">
                          ₹{product.price?.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Link
                        to={`/product/${product.id}`}
                        onClick={() => sessionStorage.setItem('previousPath', '/latest')}
                        className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm hover:bg-blue-500 transition-all duration-300 flex items-center gap-2"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-50 rounded-full mb-4">
              <Search className="w-10 h-10 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No latest products found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your search</p>
            <button onClick={clearFilters} className="px-6 py-2.5 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-all duration-300">
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LatestPage;