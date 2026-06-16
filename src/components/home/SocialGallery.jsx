import React from 'react'
import { FaInstagram } from "react-icons/fa";

const galleryImages = [
  "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=300&h=300&fit=crop",
 
  "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=300&h=300&fit=crop"
]

const SocialGallery = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="section-title">Follow Our Journey</h2>
          <p className="section-subtitle">Share your style with #LuxeBliss</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {galleryImages.map((img, idx) => (
            <div key={idx} className="relative group cursor-pointer rounded-xl overflow-hidden">
              <img src={img} alt="Gallery" className="w-full aspect-square object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                <FaInstagram className="w-8 h-8 text-white" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SocialGallery