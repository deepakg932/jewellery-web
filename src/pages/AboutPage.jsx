import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Gem, Award, Users, Clock, Shield, Sparkles } from 'lucide-react'
import { apiService } from '../services/api'

const AboutPage = () => {
  const [pageContent, setPageContent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [values, setValues] = useState([])
  const [stats, setStats] = useState([])

  // Fetch about page content from API
  useEffect(() => {
    const fetchAboutPage = async () => {
      setLoading(true)
      try {
        // Fetch page by slug
        const page = await apiService.getPageBySlug('about-us')
        
        if (page && page.status === 'published') {
          setPageContent(page)
        } else {
          console.log("About page not found")
        }
        
        // Fetch values/section data from API (you'll need to add this endpoint)
        try {
          const valuesData = await apiService.getSectionSettings('about_values')
          if (valuesData && valuesData.items) {
            setValues(valuesData.items)
          }
        } catch (error) {
          console.log("No values section data available")
        }
        
        // Fetch stats from API
        try {
          const statsData = await apiService.getStats()
          if (statsData && statsData.length > 0) {
            setStats(statsData)
          }
        } catch (error) {
          console.log("No stats data available")
        }
      } catch (error) {
        console.error("Error fetching about page:", error)
      } finally {
        setLoading(false)
      }
    }
    
    fetchAboutPage()
  }, [])

  // Default values if API doesn't provide (only as last resort)
  const defaultValues = [
    { icon: <Gem className="w-8 h-8" />, title: 'Quality First', desc: 'Every piece is crafted with precision and care using the finest materials.' },
    { icon: <Heart className="w-8 h-8" />, title: 'Ethical Sourcing', desc: 'All gemstones are ethically sourced from certified suppliers worldwide.' },
    { icon: <Award className="w-8 h-8" />, title: 'Master Craftsmanship', desc: 'Our artisans bring generations of expertise to every creation.' },
    { icon: <Clock className="w-8 h-8" />, title: 'Timeless Design', desc: 'Creating pieces that transcend trends and last for generations.' }
  ]

  // Show loading skeleton
  if (loading) {
    return (
      <div className="py-12 bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="h-10 w-48 bg-gray-200 rounded mx-auto mb-4 animate-pulse"></div>
            <div className="h-5 w-64 bg-gray-200 rounded mx-auto animate-pulse"></div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="rounded-2xl bg-gray-200 h-[400px] animate-pulse"></div>
            <div className="space-y-4">
              <div className="h-8 w-48 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
              <div className="h-4 w-5/6 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-4 w-4/6 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-12 w-32 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Parse content - split into paragraphs if needed
  const parseContent = (content) => {
    if (!content) return []
    // Split by double newlines or just return as single paragraph
    const paragraphs = content.split('\n\n')
    return paragraphs.length > 1 ? paragraphs : [content]
  }

  const contentParagraphs = pageContent ? parseContent(pageContent.content) : []

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-50 rounded-full px-4 py-1.5 mb-4">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span className="text-xs font-medium text-amber-600 uppercase tracking-wider">Our Heritage</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-light mb-3">
            {pageContent?.title || "Our Story"}
          </h1>
          <div className="flex justify-center gap-2 mb-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-amber-400" />
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-amber-400" />
          </div>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Crafting timeless elegance for generations
          </p>
        </div>

        {/* Main Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="rounded-2xl overflow-hidden shadow-lg group">
            <img 
              src={pageContent?.featured_image || "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop"} 
              alt={pageContent?.title || "Our workshop"} 
              className="w-full group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop"
              }}
            />
          </div>
          <div>
            <h2 className="text-2xl font-light mb-4">A Legacy of Excellence</h2>
            {contentParagraphs.map((paragraph, idx) => (
              <p key={idx} className="text-gray-600 mb-4 leading-relaxed">
                {paragraph}
              </p>
            ))}
            <Link to="/shop" className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-full hover:bg-amber-600 transition-all duration-300 group">
              <span>Explore Collection</span>
              <Gem className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Stats Section - Dynamic from API */}
        {stats.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, idx) => (
              <div key={stat.id || idx} className="text-center p-6 bg-gray-50 rounded-2xl hover:shadow-lg transition-shadow group">
                <div className="text-3xl font-light text-amber-600 mb-2 group-hover:scale-110 transition-transform">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Core Values Section */}
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-light text-center mb-4">Our Core Values</h2>
          <div className="flex justify-center gap-2 mb-10">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-amber-400" />
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-amber-400" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(values.length > 0 ? values : defaultValues).map((value, idx) => (
              <div key={idx} className="text-center p-6 border border-gray-100 rounded-2xl hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
                <div className="text-amber-600 flex justify-center mb-4 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="font-medium text-gray-800 mb-2">{value.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action Section */}
        <div className="bg-gradient-to-r from-gray-50 to-amber-50 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-light mb-4">
            Experience the <span className="text-amber-600">Śrī Auram</span> Difference
          </h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Explore our collection and find the perfect piece that speaks to your heart.
          </p>
          <Link to="/shop" className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-3 rounded-full hover:bg-amber-600 transition-all duration-300 group">
            <span>Shop Now</span>
            <Heart className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AboutPage