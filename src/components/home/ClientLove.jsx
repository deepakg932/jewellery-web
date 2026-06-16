import React, { useState } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Verified Buyer",
    text: "Absolutely in love with my new necklace! The quality is exceptional and the design is exactly what I was looking for.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/1.jpg"
  },
  {
    name: "Emily Chen",
    role: "Verified Buyer",
    text: "The attention to detail is remarkable. Shipping was fast and the packaging was beautiful. Will definitely shop again.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/2.jpg"
  },
  {
    name: "Michael Brown",
    role: "Verified Buyer",
    text: "Bought this as an anniversary gift and my wife was speechless. The craftsmanship is stunning.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/3.jpg"
  }
]

const ClientLove = () => {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="section-title">Client Love</h2>
        <p className="section-subtitle mb-12">What our customers are saying</p>
        
        <div className="relative">
          <div className="bg-[#faf9f8] rounded-2xl p-8 md:p-12">
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#b76e79] text-[#b76e79]" />
              ))}
            </div>
            <p className="text-gray-600 text-lg italic mb-6">"{testimonials[current].text}"</p>
            <div className="flex items-center justify-center gap-3">
              <img src={testimonials[current].image} alt={testimonials[current].name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <p className="font-medium">{testimonials[current].name}</p>
                <p className="text-sm text-gray-400">{testimonials[current].role}</p>
              </div>
            </div>
          </div>
          
          <button onClick={prev} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white shadow-md rounded-full p-2 hover:bg-[#b76e79] hover:text-white transition">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={next} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white shadow-md rounded-full p-2 hover:bg-[#b76e79] hover:text-white transition">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default ClientLove