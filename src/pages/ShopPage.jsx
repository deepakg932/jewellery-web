// ShopPage.jsx - Updated version with URL parameter support

import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom"; // Add useSearchParams
import {
  Grid3x3,
  LayoutList,
  ChevronDown,
  Search,
  X,
  Sparkles,
  SlidersHorizontal,
  Gem,
} from "lucide-react";
import ProductCard from "../components/shop/ProductCard";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";
import toast from "react-hot-toast";
import { apiService } from "../services/api";

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams(); // Get URL params
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [priceRange, setPriceRange] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingCategory, setLoadingCategory] = useState(false);

  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const priceRanges = [
    { value: "all", label: "All Prices" },
    { value: "under50000", label: "Under ₹50,000" },
    { value: "50000-100000", label: "₹50,000 - ₹1,00,000" },
    { value: "100000-200000", label: "₹1,00,000 - ₹2,00,000" },
    { value: "over200000", label: "Over ₹2,00,000" },
  ];

  const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "newest", label: "Newest" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" },
  ];

  // Fetch all products
  const fetchAllProducts = async () => {
    try {
      const productsData = await apiService.getProducts();
      console.log("All products fetched:", productsData);
      setAllProducts(productsData);
      return productsData;
    } catch (error) {
      console.error("Error fetching products:", error);
      return [];
    }
  };

  // Fetch products by category
  const fetchProductsByCategory = async (categoryId, categoryName) => {
    setLoadingCategory(true);
    try {
      const result = await apiService.getProductsByCategory(categoryId);
      console.log(`Products for ${categoryName}:`, result);

      if (result.products && result.products.length > 0) {
        setAllProducts(result.products);
      } else {
        // If no products in this category, show empty array
        setAllProducts([]);
        toast.info(`No products found in ${categoryName} category`);
      }
    } catch (error) {
      console.error("Error fetching category products:", error);
      setAllProducts([]);
    } finally {
      setLoadingCategory(false);
    }
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const categoriesData = await apiService.getCategories();
      console.log("Categories fetched:", categoriesData);

      if (categoriesData && categoriesData.length > 0) {
        // First, fetch all products to get total count
        const productsData = await fetchAllProducts();

        const formattedCategories = [
          {
            id: "all",
            name: "All",
            count: productsData.length,
            slug: "all",
          },
          ...categoriesData.map((cat) => ({
            id: cat.id,
            name: cat.name,
            slug: cat.slug || cat.name?.toLowerCase().replace(/ /g, "-"),
            count: cat.product_count || 0,
            imageUrl: cat.imageUrl,
          })),
        ];
        setCategories(formattedCategories);

        // Check URL for category parameter
        const categoryParam = searchParams.get("category");
        console.log("Category from URL:", categoryParam);

        if (categoryParam) {
          // Find category by slug or name
          const matchedCategory = formattedCategories.find(
            (cat) =>
              cat.slug === categoryParam ||
              cat.name?.toLowerCase() === categoryParam.toLowerCase(),
          );

          if (matchedCategory && matchedCategory.id !== "all") {
            console.log("Found matching category:", matchedCategory);
            setSelectedCategory(matchedCategory.name);
            setSelectedCategoryId(matchedCategory.id);
            await fetchProductsByCategory(
              matchedCategory.id,
              matchedCategory.name,
            );
          } else {
            // If no match, load all products
            await fetchAllProducts();
          }
        } else {
          // No category param, load all products
          await fetchAllProducts();
        }
      } else {
        // Fallback: extract unique categories from products
        const productsData = await fetchAllProducts();
        const uniqueCategories = [
          ...new Set(productsData.map((p) => p.category_name).filter(Boolean)),
        ];
        const formattedCategories = [
          { id: "all", name: "All", count: productsData.length, slug: "all" },
          ...uniqueCategories.map((cat, idx) => ({
            id: idx + 1,
            name: cat,
            slug: cat?.toLowerCase().replace(/ /g, "-"),
            count: productsData.filter((p) => p.category_name === cat).length,
          })),
        ];
        setCategories(formattedCategories);

        // Check URL for category parameter
        const categoryParam = searchParams.get("category");
        if (categoryParam) {
          const matchedCategory = formattedCategories.find(
            (cat) =>
              cat.slug === categoryParam ||
              cat.name?.toLowerCase() === categoryParam.toLowerCase(),
          );
          if (matchedCategory && matchedCategory.id !== "all") {
            setSelectedCategory(matchedCategory.name);
            setSelectedCategoryId(matchedCategory.id);
            // For fallback, filter products by category name
            const filtered = productsData.filter(
              (p) =>
                p.category_name?.toLowerCase() ===
                matchedCategory.name?.toLowerCase(),
            );
            setAllProducts(filtered);
          }
        }
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
      // Fallback: just fetch products
      await fetchAllProducts();
    }
  };

  // Initial load
  useEffect(() => {
    const init = async () => {
      setLoading(true);
      await fetchCategories();
      setLoading(false);
    };
    init();
  }, [searchParams]); // Add searchParams as dependency

  // Handle category selection - Update URL when category changes
  const handleCategorySelect = async (category) => {
    setSelectedCategory(category.name);

    if (category.id === "all") {
      setSelectedCategoryId(null);
      await fetchAllProducts();
      // Remove category from URL
      searchParams.delete("category");
      setSearchParams(searchParams);
    } else {
      setSelectedCategoryId(category.id);
      await fetchProductsByCategory(category.id, category.name);
      // Add category to URL
      setSearchParams({
        category:
          category.slug || category.name?.toLowerCase().replace(/ /g, "-"),
      });
    }
  };

  // Filter and sort products
  useEffect(() => {
    let filtered = [...allProducts];

    // Filter by price range
    if (priceRange !== "all") {
      filtered = filtered.filter((p) => {
        const price = parseFloat(p.price);
        if (priceRange === "under50000") return price < 50000;
        if (priceRange === "50000-100000")
          return price >= 50000 && price <= 100000;
        if (priceRange === "100000-200000")
          return price >= 100000 && price <= 200000;
        if (priceRange === "over200000") return price > 200000;
        return true;
      });
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (p.category_name &&
            p.category_name
              .toLowerCase()
              .includes(searchQuery.toLowerCase())) ||
          (p.sku && p.sku.toLowerCase().includes(searchQuery.toLowerCase())),
      );
    }

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
        break;
      case "price-high":
        filtered.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
        break;
      case "rating":
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "newest":
        filtered.sort((a, b) => (b.id || 0) - (a.id || 0));
        break;
      default:
        // featured - maintain original order
        break;
    }

    setFilteredProducts(filtered);
  }, [priceRange, sortBy, searchQuery, allProducts]);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`, {
      icon: "🛍️",
      duration: 2000,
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

  const handleQuickView = (product) => {
    console.log("Quick view:", product);
  };

  const clearFilters = () => {
    setPriceRange("all");
    setSearchQuery("");
    setSortBy("featured");
  };

  const clearAll = async () => {
    setSelectedCategory("all");
    setSelectedCategoryId(null);
    setPriceRange("all");
    setSearchQuery("");
    setSortBy("featured");
    // Remove category from URL
    searchParams.delete("category");
    setSearchParams(searchParams);
    await fetchAllProducts();
  };

  const activeFiltersCount = [
    selectedCategory !== "all",
    priceRange !== "all",
    searchQuery !== "",
  ].filter(Boolean).length;

  // Format price for display
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Get image URL
  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http")) return imagePath;
    return `https://jewelerybillingsoftware.com/storage/${imagePath}`;
  };

  // Show loading skeleton
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="h-8 w-32 bg-gray-200 rounded-full mx-auto mb-4 animate-pulse"></div>
            <div className="h-10 w-64 bg-gray-200 rounded mx-auto mb-4 animate-pulse"></div>
            <div className="h-6 w-96 bg-gray-200 rounded mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden shadow-sm"
              >
                <div className="aspect-[4/5] bg-gray-200 animate-pulse"></div>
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-rose-50 rounded-full px-4 py-1.5 mb-4">
            <Sparkles className="w-4 h-4 text-rose-500" />
            <span className="text-xs font-medium text-rose-600 uppercase tracking-wider">
              Luxury Collection
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-light mb-4">
            Our{" "}
            <span className="font-semibold bg-gradient-to-r from-gray-900 to-rose-700 bg-clip-text text-transparent">
              Collection
            </span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Discover timeless pieces crafted with love and exceptional artistry
          </p>
        </div>

        {/* Category Showcase Section */}
        {categories.length > 1 && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-light">
                Shop by{" "}
                <span className="font-semibold text-rose-500">Category</span>
              </h2>
              {selectedCategory !== "all" && (
                <button
                  onClick={clearAll}
                  className="text-xs text-rose-500 hover:text-rose-600 transition-colors"
                >
                  View All →
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategorySelect(category)}
                  className={`group relative overflow-hidden rounded-2xl transition-all duration-500 ${
                    selectedCategory === category.name
                      ? "ring-2 ring-rose-500 shadow-lg scale-105"
                      : "hover:shadow-xl hover:scale-105"
                  }`}
                >
                  <div className="relative aspect-[3/2] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                    {category.imageUrl ? (
                      <img
                        src={getImageUrl(category.imageUrl)}
                        alt={category.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => {
                          e.target.src = `https://placehold.co/400x400?text=${category.name}`;
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-rose-100 to-amber-100">
                        <Gem className="w-8 h-8 text-rose-400" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                    {/* Category Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 text-center">
                      <h3 className="text-white font-semibold text-sm sm:text-base">
                        {category.name}
                      </h3>
                      <p className="text-white/80 text-xs">
                        {category.count || 0} items
                      </p>
                    </div>

                    {/* Active Indicator */}
                    {selectedCategory === category.name && (
                      <div className="absolute top-2 right-2 bg-rose-500 rounded-full p-1">
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Loading indicator for category change */}
        {loadingCategory && (
          <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-6 flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-gray-700">Loading products...</span>
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className="relative max-w-md mx-auto mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-full outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all duration-300"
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

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm hover:border-rose-400 transition-all duration-300"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeFiltersCount > 0 && (
                <span className="bg-rose-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${showFilters ? "rotate-180" : ""}`}
              />
            </button>
            {activeFiltersCount > 0 && (
              <button
                onClick={clearFilters}
                className="text-xs text-rose-500 hover:text-rose-600 transition-colors"
              >
                Clear filters
              </button>
            )}
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm border border-gray-200 rounded-full px-4 py-2 bg-white outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all duration-300"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <div className="flex border border-gray-200 rounded-full overflow-hidden bg-white">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 px-3 transition-all duration-300 ${viewMode === "grid" ? "bg-rose-500 text-white" : "hover:bg-gray-100"}`}
              >
                <Grid3x3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 px-3 transition-all duration-300 ${viewMode === "list" ? "bg-rose-500 text-white" : "hover:bg-gray-100"}`}
              >
                <LayoutList className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <Gem className="w-4 h-4 text-rose-500" />
                  Categories
                </h4>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategorySelect(cat)}
                      className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                        selectedCategory === cat.name
                          ? "bg-rose-500 text-white shadow-md shadow-rose-200"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {cat.name} ({cat.count || 0})
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">
                  Price Range
                </h4>
                <div className="flex flex-wrap gap-2">
                  {priceRanges.map((range) => (
                    <button
                      key={range.value}
                      onClick={() => setPriceRange(range.value)}
                      className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                        priceRange === range.value
                          ? "bg-rose-500 text-white shadow-md shadow-rose-200"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="mb-6 pb-2 border-b border-gray-100">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-700">
              {filteredProducts.length}
            </span>{" "}
            products
            {selectedCategory !== "all" && (
              <span className="ml-2 text-rose-500"> in {selectedCategory}</span>
            )}
          </p>
        </div>

        {/* Products Grid/List */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-rose-50 rounded-full mb-4">
              <Search className="w-8 h-8 text-rose-500" />
            </div>
            <h3 className="text-xl font-medium text-gray-800 mb-2">
              No products found
            </h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your filters or search terms
            </p>
            <button
              onClick={clearAll}
              className="px-6 py-2.5 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition-all duration-300"
            >
              Clear all filters
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={handleQuickView}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
                isInWishlist={isInWishlist(product.id)}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="flex gap-4 bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-lg transition-all duration-300 group"
              >
                <img
                  src={getImageUrl(product.imageUrl)}
                  alt={product.name}
                  className="w-24 h-24 object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = "https://placehold.co/400x400?text=Product";
                  }}
                />
                <div className="flex-1">
                  {product.category_name && (
                    <p className="text-xs text-gray-400 uppercase tracking-wider">
                      {product.category_name}
                    </p>
                  )}
                  <h3 className="font-medium text-gray-800 hover:text-rose-500 transition-colors">
                    <Link to={`/product/${product.id}`}>{product.name}</Link>
                  </h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xl font-semibold text-gray-900">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>
                  {product.sku && (
                    <p className="text-xs text-gray-400 mt-1">
                      SKU: {product.sku}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="px-6 py-2.5 bg-gray-900 text-white rounded-xl font-medium hover:bg-rose-500 transition-all duration-300 flex items-center gap-2"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
      `}</style>
    </div>
  );
};

export default ShopPage;
