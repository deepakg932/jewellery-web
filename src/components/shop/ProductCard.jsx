// src/components/common/ProductCard.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  Eye,
  Star,
  ShoppingBag,
  Sparkles,
  Flame,
  MessageCircle,
} from "lucide-react";
import imagePLS from "../../assets/ChatGPT Image Jun 18, 2026, 11_13_51 AM.png"

const ProductCard = ({
  product,
  onAddToWishlist,
  isInWishlist,
  onProductClick,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  if (!product || !product.id) return null;

  const renderStars = (rating) => {
    if (!rating) return null;
    return (
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i < Math.floor(rating)
                ? "fill-amber-400 text-amber-400"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith("http")) return path;
    return `https://jewelerybillingsoftware.com/storage/${path}`;
  };

  const imageUrl = getImageUrl(product.imageUrl || product.image);
  const discount =
    product.originalPrice && product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0;

  const badge = product.badge || (product.isNew ? "New" : null);
  const isTrending = product.isTrending || product.rank;

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToWishlist?.(product);
  };

  const handleProductClick = (e) => {
    if (onProductClick) onProductClick();
  };

  return (
    <div
      className="group relative bg-white rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="relative aspect-[5/5] overflow-hidden">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 animate-pulse" />
          )}
          <Link to={`/product/${product.id}`} onClick={handleProductClick}>
            <img
              src={imageUrl || imagePLS}
              alt={product.name || "Product"}
              className={`w-full h-full object-cover transition-all duration-700 ${
                isHovered ? "scale-110" : "scale-100"
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={(e) => {
                e.target.src = "https://placehold.co/600x600?text=No+Image";
              }}
            />
          </Link>
        </div>

        {/* Badges */}
        {isTrending && (
          <span className="absolute top-3 left-3 z-10 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg flex items-center gap-1">
            <Flame className="w-3 h-3" />#{product.rank || "Hot"}
          </span>
        )}

        {!isTrending && badge && (
          <span
            className={`absolute top-3 left-3 z-10 px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg ${
              badge === "New"
                ? "bg-blue-500 text-white"
                : badge === "Best Seller"
                  ? "bg-rose-500 text-white"
                  : "bg-gray-500 text-white"
            }`}
          >
            {badge}
          </span>
        )}

        {discount > 0 && (
          <span className="absolute top-3 right-3 z-10 bg-white/95 backdrop-blur-sm rounded-full px-2 py-1 shadow-lg">
            <span className="text-xs font-bold text-rose-500">
              -{discount}%
            </span>
          </span>
        )}

        {isTrending && product.total_quantity_sold > 0 && (
          <span className="absolute bottom-3 right-3 z-10 bg-black/70 backdrop-blur-sm text-white text-xs font-medium px-2 py-1 rounded-full shadow-lg flex items-center gap-1">
            <ShoppingBag className="w-3 h-3" />
            {product.total_quantity_sold} sold
          </span>
        )}

        {/* Quick Actions Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center gap-3 transition-all duration-500 z-20 ${
            isHovered ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        >
          <button
            onClick={handleWishlist}
            className="p-3 bg-white rounded-full hover:bg-rose-500 hover:text-white transition-all duration-300 transform hover:scale-110 shadow-lg"
            title={isInWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            <Heart
              className={`w-5 h-5 transition-all ${isInWishlist ? "fill-rose-500 text-rose-500" : ""}`}
            />
          </button>
          {/* ✅ REPLACED Add to Cart with Inquire button */}
          <Link
            to="/inquiry"
            state={{ product }}
            onClick={handleProductClick}
            className="p-3 bg-white rounded-full hover:bg-rose-500 hover:text-white transition-all duration-300 transform hover:scale-110 shadow-lg"
            title="Inquire Now"
          >
            <MessageCircle className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5 bg-white">
        {product.category && (
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
            {product.category}
          </p>
        )}

        <Link to={`/product/${product.id}`} onClick={handleProductClick}>
          <h3 className="font-medium text-gray-800 mb-2 line-clamp-1 hover:text-rose-500 transition-colors">
            {product.name}
          </h3>
        </Link>

        {product.rating && (
          <div className="flex items-center justify-between mb-3">
            {renderStars(product.rating)}
            {product.reviews !== undefined && (
              <span className="text-xs text-gray-400">
                ({product.reviews} reviews)
              </span>
            )}
          </div>
        )}

        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl font-semibold text-gray-900">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              ₹{Number(product.originalPrice).toLocaleString("en-IN")}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          {/* ✅ REPLACED Add to Cart with Inquire button */}
          <Link
            to="/inquiry"
            state={{ product }}
            onClick={handleProductClick}
            className="flex-1 bg-gray-900 text-white rounded-xl py-2.5 text-sm font-medium hover:bg-rose-500 transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
            Inquire Now
          </Link>

          <Link
            to={`/product/${product.id}`}
            onClick={handleProductClick}
            className="px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm font-medium hover:border-rose-400 hover:text-rose-500 transition-all duration-300 flex items-center justify-center gap-1"
          >
            <Eye className="w-4 h-4" />
            Details
          </Link>
        </div>
      </div>

      <style>{`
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

export default ProductCard;
