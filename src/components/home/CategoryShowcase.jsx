import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, TrendingUp, Clock, Star, Gem, Heart, Crown, Diamond } from 'lucide-react'
import { apiService } from '../../services/api'

const CategoryShowcase = () => {
  const [hoveredCard, setHoveredCard] = useState(null)
  const [isVisible, setIsVisible] = useState(false)
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  // Icon mapping based on category name
  const getCategoryIcon = (categoryName) => {
    const name = categoryName?.toLowerCase() || ''
    if (name.includes('ring')) return '💍'
    if (name.includes('necklace') || name.includes('chain')) return '✨'
    if (name.includes('earring')) return '💎'
    if (name.includes('bracelet') || name.includes('bangle')) return '⭐'
    if (name.includes('pendant')) return '🔱'
    if (name.includes('set')) return '👑'
    return '✨'
  }

  // Get badge text based on category or random selection
  const getBadgeText = (categoryName, index) => {
    const badges = ['Best Sellers', 'Limited Edition', 'Trending', 'New Arrivals', 'Exclusive', 'Premium']
    const name = categoryName?.toLowerCase() || ''
    
    if (name.includes('ring')) return 'Limited Edition'
    if (name.includes('necklace')) return 'Best Sellers'
    if (name.includes('earring')) return 'Trending'
    if (name.includes('bracelet')) return 'New Arrivals'
    return badges[index % badges.length]
  }

  // Get badge icon component
  const getBadgeIcon = (badge) => {
    switch(badge) {
      case 'Best Sellers': return <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
      case 'Limited Edition': return <Sparkles className="w-3 h-3 text-rose-500" />
      case 'Trending': return <TrendingUp className="w-3 h-3 text-blue-500" />
      case 'New Arrivals': return <Clock className="w-3 h-3 text-green-500" />
      case 'Exclusive': return <Crown className="w-3 h-3 text-purple-500" />
      case 'Premium': return <Diamond className="w-3 h-3 text-indigo-500" />
      default: return <Sparkles className="w-3 h-3 text-amber-500" />
    }
  }

  // Fetch categories from API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true)
        const categoriesData = await apiService.getCategories()
        console.log("Categories fetched for showcase:", categoriesData)
        
        if (categoriesData && categoriesData.length > 0) {
          // Transform API categories to component format
          const formattedCategories = categoriesData
            .filter(cat => cat.is_active !== 0) // Only active categories
            .map((cat, index) => ({
              id: cat.id,
              name: cat.name,
              slug: cat.slug || cat.name?.toLowerCase().replace(/ /g, '-'),
              image: cat.imageUrl || cat.image,
              imageUrl: cat.imageUrl || cat.image,
              count: cat.product_count || 0,
              badge: getBadgeText(cat.name, index),
              icon: getCategoryIcon(cat.name),
              description: cat.description,
              parent_id: cat.parent_id,
              subcategories: cat.subcategories || []
            }))
          
          setCategories(formattedCategories)
        } else {
          // If no categories from API, use empty array
          setCategories([])
        }
      } catch (error) {
        console.error("Error fetching categories:", error)
        setCategories([])
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )
    
    const section = document.getElementById('category-section')
    if (section) observer.observe(section)
    
    return () => {
      if (section) observer.unobserve(section)
    }
  }, [])

  // Loading skeleton
  if (loading) {
    return (
      <section id="category-section" className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header Skeleton */}
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 bg-rose-50 rounded-full px-4 py-1.5 mb-4">
              <div className="w-4 h-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="w-32 h-3 bg-gray-200 rounded animate-pulse"></div>
            </div>
            <div className="h-10 w-64 bg-gray-200 rounded mx-auto mb-4 animate-pulse"></div>
            <div className="h-5 w-96 bg-gray-200 rounded mx-auto animate-pulse"></div>
          </div>

          {/* Categories Grid Skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-2xl overflow-hidden bg-white shadow-md">
                <div className="relative h-80 bg-gray-200 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="h-6 w-24 bg-gray-300 rounded mb-2 animate-pulse"></div>
                  <div className="h-4 w-32 bg-gray-300 rounded animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  // Don't render if no categories
  if (categories.length === 0) {
    return null
  }

  return (
    <section id="category-section" className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50/30 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-rose-100/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-amber-100/20 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-12 md:mb-16 transition-all duration-700 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="inline-flex items-center gap-2 bg-rose-50 rounded-full px-4 py-1.5 mb-4">
            <Sparkles className="w-4 h-4 text-rose-500" />
            <span className="text-xs font-medium text-rose-600 uppercase tracking-wider">Curated Collections</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mb-4">
            Shop by <span className="font-semibold bg-gradient-to-r from-gray-900 to-rose-700 bg-clip-text text-transparent">Category</span>
          </h2>
          
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
            Find your perfect piece from our carefully curated collections
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {categories.map((cat, idx) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.slug || cat.name?.toLowerCase()}`}
              className="group"
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className={`relative rounded-2xl overflow-hidden bg-white shadow-lg transition-all duration-500 transform ${
                hoveredCard === idx ? 'scale-105 shadow-2xl' : 'shadow-md'
              }`}>
                {/* Image Container */}
                <div className="relative h-40 overflow-hidden">
                  {cat.image ? (
                    <img 
                      src={cat.image} 
                      alt={cat.name} 
                      className={`w-full h-full object-cover transition-all duration-700 ${
                        hoveredCard === idx ? 'scale-110' : 'scale-100'
                      }`}
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/600x700?text=" + cat.name
                      }}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-rose-100 to-amber-100 flex items-center justify-center">
                      <Gem className="w-10 h-10 text-rose-400" />
                    </div>
                  )}
                  
                  {/* Overlay Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-500 ${
                    hoveredCard === idx ? 'opacity-100' : 'opacity-80'
                  }`} />
                  
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                    <h3 className={`text-lg font-semibold mb-1 transition-all duration-300 ${
                      hoveredCard === idx ? 'translate-y-0' : ''
                    }`}>
                      {cat.name}
                    </h3>
                    <p className="text-white/80 text-sm mb-0">
                      {cat.count} {cat.count === 1 ? 'style' : 'exquisite styles'}
                    </p>
                    
                    {/* Shop Now Button (shows on hover) */}
                    {/* <div className={`overflow-hidden transition-all duration-300 ${
                      hoveredCard === idx ? 'max-h-6 opacity-100 mt-2' : 'max-h-0 opacity-0'
                    }`}>
                      <span className="inline-flex items-center gap-1 text-sm  text-white hover:gap-1 transition-all">
                        Shop Collection 
                        <ArrowRight className="w-2 h-2" />
                      </span>
                    </div> */}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button - Only show if there are more than 4 categories */}
        {categories.length > 4 && (
          <div className={`text-center mt-12 transition-all duration-700 delay-300 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <Link 
              to="/shop" 
              className="group inline-flex items-center gap-2 px-8 py-3.5 bg-white text-gray-700 rounded-full border-2 border-gray-200 hover:border-rose-400 hover:text-rose-500 transition-all duration-300 hover:shadow-lg"
            >
              <span className="font-medium">View All Categories</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent"></div>
    </section>
  )
}

export default CategoryShowcase