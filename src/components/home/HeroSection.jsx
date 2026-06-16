import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Star,
  Shield,
  Sparkles,
  TrendingUp,
  ChevronRight,
} from "lucide-react";
import { apiService } from "../../services/api";

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [banners, setBanners] = useState([]);
  const [offers, setOffers] = useState([]);

  const [loading, setLoading] = useState(true);

  // Fetch banners, offers, and  from API
  useEffect(() => {
    const fetchHeroData = async () => {
      setLoading(true);
      try {
        // Fetch banners
        const bannersData = await apiService.getBanners();
        const activeBanners = bannersData.filter(
          (banner) => banner.isActive !== false,
        );
        setBanners(activeBanners);

        // Fetch offers
        const offersData = await apiService.getOffers();
        const activeOffers = offersData.filter(
          (offer) => offer.isActive !== false,
        );
        setOffers(activeOffers);
      } catch (error) {
        console.error("Error fetching hero data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHeroData();
  }, []);

  // Auto-rotate slides
  useEffect(() => {
    if (banners.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners.length]);

  // Show loading skeleton
  if (loading) {
    return (
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-rose-50/30 via-white to-amber-50/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <div className="h-8 w-32 bg-gray-200 rounded-full animate-pulse"></div>
              <div className="space-y-3">
                <div className="h-16 w-full bg-gray-200 rounded animate-pulse"></div>
                <div className="h-16 w-3/4 bg-gray-200 rounded animate-pulse"></div>
              </div>
              <div className="h-20 w-full bg-gray-200 rounded animate-pulse"></div>
              <div className="flex gap-4">
                <div className="h-12 w-32 bg-gray-200 rounded-full animate-pulse"></div>
                <div className="h-12 w-32 bg-gray-200 rounded-full animate-pulse"></div>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-[450px] sm:h-[500px] lg:h-[550px] bg-gray-200 rounded-3xl animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Get current banner
  const currentBanner = banners[currentSlide] || banners[0];

  return (
    <>
      {/* Main Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-rose-50/30 via-white to-amber-50/20">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-rose-200/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-rose-100/10 to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="animate-fadeInUp">
              {/* Badge - Show first offer if available */}
              {offers.length > 0 && offers[0] && (
                <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 shadow-sm border border-rose-100">
                  <Sparkles className="w-4 h-4 text-rose-500" />
                  <span className="text-xs font-medium text-gray-700 tracking-wide">
                    {offers[0].title || "SPECIAL OFFER"}
                  </span>
                </div>
              )}

              {/* Main Heading */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-light leading-[1.1] tracking-tight mb-6">
                {currentBanner?.title?.split(" ")[0] || "Discover"}
                <span className="block font-semibold bg-gradient-to-r from-gray-900 via-rose-800 to-gray-900 bg-clip-text text-transparent mt-2">
                  {currentBanner?.title?.split(" ").slice(1).join(" ") ||
                    "Elegance"}
                </span>
              </h1>

              {/* Description */}
              <p className="text-gray-500 text-base sm:text-lg mb-8 max-w-lg leading-relaxed">
                {currentBanner?.subtitle ||
                  "Discover our curated collection of timeless pieces designed to elevate every moment."}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 mb-10">
                <Link
                  to="/shop"
                  className="group relative inline-flex items-center gap-2 px-8 py-3.5 bg-gray-900 text-white rounded-full overflow-hidden transition-all duration-300 hover:bg-rose-500 hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  <span className="relative z-10 font-medium">
                    {currentBanner?.ctaText || "Shop Now"}
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform relative z-10" />
                  <div className="absolute inset-0 bg-gradient-to-r from-rose-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>

                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-gray-700 rounded-full border border-gray-200 hover:border-rose-400 hover:text-rose-500 transition-all duration-300 hover:shadow-md"
                >
                  Our Story
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Content - Image Slider */}
            {banners.length > 0 && (
              <div className="relative lg:pl-8">
                {/* Main Image Container */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                  <div className="relative overflow-hidden">
                    {banners.map((banner, index) => (
                      <div
                        key={banner.id || index}
                        className={`transition-all duration-700 ease-in-out ${
                          currentSlide === index
                            ? "block animate-scaleIn"
                            : "hidden"
                        }`}
                      >
                        <img
                          src={banner.imageUrl}
                          alt={banner.title || "Hero image"}
                          className="w-full h-[450px] sm:h-[500px] lg:h-[550px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Image Navigation Dots */}
                  {banners.length > 1 && (
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                      {banners.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentSlide(index)}
                          className={`transition-all duration-300 rounded-full ${
                            currentSlide === index
                              ? "w-8 h-2 bg-rose-500"
                              : "w-2 h-2 bg-white/50 hover:bg-white/80"
                          }`}
                        />
                      ))}
                    </div>
                  )}

                  {/* Offer Badge Cards - Dynamic from API */}
                  {offers.length > 0 && offers[0] && (
                    <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl p-4 max-w-[220px] animate-slideInLeft">
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <span className="text-xs font-semibold text-gray-700">
                          {offers[0].discount || "Special Offer"}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        {offers[0].description || "Exclusive designs for you"}
                      </p>
                      {offers[0].code && (
                        <p className="text-xs text-rose-500 font-mono mt-2">
                          Code: {offers[0].code}
                        </p>
                      )}
                    </div>
                  )}

                  {offers.length > 1 && offers[1] && (
                    <div className="absolute -bottom-5 -right-5 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-4 max-w-[200px] animate-slideInRight">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="w-4 h-4 text-rose-500" />
                        <span className="text-xs font-semibold text-gray-700">
                          {offers[1].title || "Special Deal"}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        {offers[1].description || "Limited time offer"}
                      </p>
                    </div>
                  )}
                </div>

                {/* Floating Elements */}
                {offers.length > 0 && (
                  <div className="absolute -top-4 -right-4 bg-rose-500 text-white rounded-full p-3 shadow-lg animate-float">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-gray-400 uppercase tracking-wider">
              Scroll
            </span>
            <div className="w-0.5 h-12 bg-gradient-to-b from-rose-400 to-transparent rounded-full animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes scroll {
          0% {
            transform: scaleY(0);
            transform-origin: top;
          }
          50% {
            transform: scaleY(1);
            transform-origin: top;
          }
          50.1% {
            transform: scaleY(1);
            transform-origin: bottom;
          }
          100% {
            transform: scaleY(0);
            transform-origin: bottom;
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }
        
        .animate-scaleIn {
          animation: scaleIn 0.6s ease-out;
        }
        
        .animate-slideInLeft {
          animation: slideInLeft 0.6s ease-out;
        }
        
        .animate-slideInRight {
          animation: slideInRight 0.6s ease-out;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-scroll {
          animation: scroll 2s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default HeroSection;
