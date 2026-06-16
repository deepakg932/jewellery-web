import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Shield, FileText, Scale, Clock, Mail, Phone, MapPin, ChevronRight, Sparkles } from 'lucide-react'
import { apiService } from '../services/api'

const TermsAndConditionsPage = () => {
  const [pageContent, setPageContent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(null)

  // Fetch terms page content from API
  useEffect(() => {
    const fetchTermsPage = async () => {
      setLoading(true)
      try {
        // Fetch page by slug
        const page = await apiService.getPageBySlug('terms-and-consdition')
        
        if (page && page.status === 'published') {
          setPageContent(page)
          
          // Format last updated date
          if (page.updated_at) {
            const date = new Date(page.updated_at)
            setLastUpdated(date.toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            }))
          }
        } else {
          console.log("Terms page not found")
        }
      } catch (error) {
        console.error("Error fetching terms page:", error)
      } finally {
        setLoading(false)
      }
    }
    
    fetchTermsPage()
  }, [])

  // Parse content into sections
  const parseContentIntoSections = (content) => {
    if (!content) return []
    
    // Split by double newlines or numbered sections
    const sections = []
    const lines = content.split('\n')
    let currentSection = { title: '', content: '' }
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim()
      if (!line) continue
      
      // Check if line looks like a heading (numbers, uppercase, or short)
      const isHeading = /^\d+\./.test(line) || 
                       /^[A-Z][A-Z\s]{3,}$/.test(line) ||
                       (line.length < 50 && line.endsWith(':'))
      
      if (isHeading && currentSection.title) {
        sections.push({ ...currentSection })
        currentSection = { title: line, content: '' }
      } else if (isHeading) {
        currentSection.title = line
      } else {
        currentSection.content += (currentSection.content ? ' ' : '') + line
      }
    }
    
    if (currentSection.title || currentSection.content) {
      sections.push(currentSection)
    }
    
    return sections.length > 0 ? sections : [{ title: '', content: content }]
  }

  const sections = pageContent ? parseContentIntoSections(pageContent.content) : []

  // Quick navigation links
  const navLinks = [
    { icon: <Shield className="w-4 h-4" />, label: "Terms of Use", href: "#terms" },
    { icon: <Scale className="w-4 h-4" />, label: "Legal Information", href: "#legal" },
    { icon: <FileText className="w-4 h-4" />, label: "User Guidelines", href: "#guidelines" },
    { icon: <Clock className="w-4 h-4" />, label: "Updates", href: "#updates" }
  ]

  // Show loading skeleton
  if (loading) {
    return (
      <div className="py-12 bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="h-10 w-64 bg-gray-200 rounded mx-auto mb-4 animate-pulse"></div>
            <div className="h-5 w-48 bg-gray-200 rounded mx-auto animate-pulse"></div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-2xl p-6 sticky top-24">
                <div className="h-6 w-32 bg-gray-200 rounded mb-4 animate-pulse"></div>
                <div className="space-y-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="h-10 w-full bg-gray-200 rounded animate-pulse"></div>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-3">
              <div className="space-y-8">
                {[1, 2, 3].map(i => (
                  <div key={i} className="space-y-4">
                    <div className="h-8 w-48 bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-4 w-5/6 bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-4 w-4/6 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Don't render if no content
  if (!pageContent) {
    return (
      <div className="py-12 bg-white min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileText className="w-10 h-10 text-amber-600" />
          </div>
          <h2 className="text-2xl font-light mb-3">Page Not Found</h2>
          <p className="text-gray-500 mb-6">
            The terms and conditions page is currently unavailable.
          </p>
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-full hover:bg-amber-600 transition-all duration-300"
          >
            Return Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-50 rounded-full px-4 py-1.5 mb-4">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span className="text-xs font-medium text-amber-600 uppercase tracking-wider">Legal Information</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-light mb-3">
            {pageContent.title || "Terms and Conditions"}
          </h1>
          <div className="flex justify-center gap-2 mb-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-amber-400" />
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-amber-400" />
          </div>
          <p className="text-gray-500 text-sm max-w-2xl mx-auto">
            Please read these terms carefully before using our website
          </p>
          {lastUpdated && (
            <p className="text-xs text-gray-400 mt-3">
              Last Updated: {lastUpdated}
            </p>
          )}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-2xl p-6 sticky top-24">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber-600" />
                Quick Navigation
              </h3>
              <nav className="space-y-2">
                {navLinks.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.href}
                    className="flex items-center gap-3 px-3 py-2 text-sm text-gray-600 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all duration-200 group"
                  >
                    <span className="text-amber-500 group-hover:scale-110 transition-transform">
                      {link.icon}
                    </span>
                    <span>{link.label}</span>
                    <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                ))}
              </nav>
              
              {/* Contact Support */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                  Need Help?
                </h4>
                <div className="space-y-2">
                  <a href="mailto:legal@shriauram.com" className="flex items-center gap-2 text-xs text-gray-500 hover:text-amber-600 transition-colors">
                    <Mail className="w-3 h-3" />
                    legal@shriauram.com
                  </a>
                  <a href="tel:+911234567890" className="flex items-center gap-2 text-xs text-gray-500 hover:text-amber-600 transition-colors">
                    <Phone className="w-3 h-3" />
                    +91 123 456 7890
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="prose prose-lg max-w-none">
              {sections.map((section, idx) => (
                <div key={idx} className="mb-8" id={idx === 0 ? "terms" : idx === 1 ? "legal" : idx === 2 ? "guidelines" : "updates"}>
                  {section.title && (
                    <h2 className="text-2xl font-light mb-4 text-gray-800 flex items-center gap-2">
                      <span className="w-1 h-6 bg-amber-500 rounded-full"></span>
                      {section.title.replace(/^\d+\.\s*/, '').replace(':', '')}
                    </h2>
                  )}
                  <div className="text-gray-600 leading-relaxed space-y-4">
                    {section.content.split('\n\n').map((paragraph, pIdx) => (
                      <p key={pIdx} className="text-gray-600 leading-relaxed">
                        {paragraph.trim()}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
              
              {/* If no sections were parsed, show raw content */}
              {sections.length === 1 && !sections[0].title && (
                <div className="text-gray-600 leading-relaxed space-y-4">
                  {pageContent.content.split('\n\n').map((paragraph, idx) => (
                    <p key={idx} className="text-gray-600 leading-relaxed">
                      {paragraph.trim()}
                    </p>
                  ))}
                </div>
              )}
            </div>

            {/* Acceptance Section */}
            <div className="mt-8 p-6 bg-amber-50 rounded-2xl border border-amber-100">
              <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                <Shield className="w-5 h-5 text-amber-600" />
                By using our website, you agree to these terms
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                If you do not agree with any part of these terms, please do not use our website or services.
              </p>
              <Link 
                to="/contact" 
                className="inline-flex items-center gap-2 text-sm text-amber-600 hover:text-amber-700 transition-colors"
              >
                Contact us if you have questions
                <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-12 pt-8 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Śrī Auram. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}

export default TermsAndConditionsPage