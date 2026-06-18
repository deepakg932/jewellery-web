// src/components/home/CuratedPicks.jsx
import React, { useState, useEffect } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

// ✅ Import the unified ProductCard from common (not the shop one)
import ProductCard from "../shop/ProductCard";
import { useCart } from "../../hooks/useCart";
import { useWishlist } from "../../hooks/useWishlist";
import { apiService } from "../../services/api";

const CuratedPicks = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sectionTitle, setSectionTitle] = useState("Curated For You");
  const [sectionSubtitle, setSectionSubtitle] = useState(
    "Handpicked pieces that define timeless elegance",
  );
  const [sectionBadge, setSectionBadge] = useState("Handpicked Selection");
  const [displayCount, setDisplayCount] = useState(8);
  const [totalProducts, setTotalProducts] = useState(0);

  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const productsData = await apiService.getProducts(1, 100);
        setProducts(productsData);
        setTotalProducts(productsData.length);

        // Optional section settings
        try {
          const sectionData =
            await apiService.getSectionSettings("curated_picks");
          if (sectionData) {
            if (sectionData.title) setSectionTitle(sectionData.title);
            if (sectionData.subtitle) setSectionSubtitle(sectionData.subtitle);
            if (sectionData.badge) setSectionBadge(sectionData.badge);
            if (sectionData.display_count)
              setDisplayCount(sectionData.display_count);
          }
        } catch (sectionError) {
          console.log("No section settings found, using defaults");
        }
      } catch (error) {
        console.error("Error fetching curated picks:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`, {
      icon: "🛍️",
      duration: 2000,
      position: "bottom-right",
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
      toast.success(`${product.name} removed from wishlist!`, {
        icon: "💔",
        duration: 2000,
        position: "bottom-right",
        style: {
          background: "#FFFFFF",
          color: "#b76e79",
          border: "1px solid #b76e79",
          borderRadius: "12px",
        },
      });
    } else {
      addToWishlist(product);
      toast.success(`${product.name} added to wishlist!`, {
        icon: "❤️",
        duration: 2000,
        position: "bottom-right",
        style: {
          background: "#FFFFFF",
          color: "#b76e79",
          border: "1px solid #b76e79",
          borderRadius: "12px",
        },
      });
    }
  };

  // Get visible products
  const visibleProducts = products.slice(0, displayCount);
  const hasMoreProducts = totalProducts > displayCount;

  // Loading skeleton
  if (loading) {
    return (
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="h-8 w-32 bg-gray-200 rounded-full mx-auto mb-4 animate-pulse"></div>
            <div className="h-10 w-64 bg-gray-200 rounded mx-auto mb-4 animate-pulse"></div>
            <div className="h-6 w-96 bg-gray-200 rounded mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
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
      </section>
    );
  }

  if (products.length === 0) return null;

  // Split title for styling
  const titleWords = sectionTitle.split(" ");
  const firstWord = titleWords[0];
  const remainingWords = titleWords.slice(1).join(" ");

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-rose-50 rounded-full px-4 py-1.5 mb-4">
            <Sparkles className="w-4 h-4 text-rose-500" />
            <span className="text-xs font-medium text-rose-600 uppercase tracking-wider">
              {sectionBadge}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-light mb-4">
            {firstWord}{" "}
            {remainingWords && (
              <span className="font-semibold bg-gradient-to-r from-gray-900 to-rose-700 bg-clip-text text-transparent">
                {remainingWords}
              </span>
            )}
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            {sectionSubtitle}
          </p>
        </div>

        {/* Products Grid */}
        {visibleProducts.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                  isInWishlist={isInWishlist(product.id)}
                  onProductClick={() =>
                    sessionStorage.removeItem("previousPath")
                  }
                />
              ))}
            </div>

            {/* View All Button */}
            {hasMoreProducts && (
              <div className="text-center mt-12">
                <Link
                  to="/shop"
                  className="group inline-flex items-center gap-2 px-8 py-3.5 bg-white text-gray-700 rounded-full border-2 border-gray-200 hover:border-rose-400 hover:text-rose-500 transition-all duration-300 hover:shadow-lg"
                >
                  <span className="font-medium">
                    View All {totalProducts} Products
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            )}

            <div className="text-center mt-6">
              <p className="text-sm text-gray-400">
                Showing {visibleProducts.length} of {totalProducts} exquisite
                pieces
              </p>
            </div>
          </>
        )}
      </div>

      <style jsx>{`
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

        .grid > div {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }

        .grid > div:nth-child(1) {
          animation-delay: 0.1s;
        }
        .grid > div:nth-child(2) {
          animation-delay: 0.2s;
        }
        .grid > div:nth-child(3) {
          animation-delay: 0.3s;
        }
        .grid > div:nth-child(4) {
          animation-delay: 0.4s;
        }
        .grid > div:nth-child(5) {
          animation-delay: 0.5s;
        }
        .grid > div:nth-child(6) {
          animation-delay: 0.6s;
        }
        .grid > div:nth-child(7) {
          animation-delay: 0.7s;
        }
        .grid > div:nth-child(8) {
          animation-delay: 0.8s;
        }
      `}</style>
    </section>
  );
};

export default CuratedPicks;
