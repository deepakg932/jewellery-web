import React from 'react'
import { Truck, RotateCcw, Shield, Gift } from 'lucide-react'

const features = [
  { icon: <Truck className="w-8 h-8" />, title: "Free Shipping", desc: "On orders over $500" },
  { icon: <RotateCcw className="w-8 h-8" />, title: "Easy Returns", desc: "30-day return policy" },
  { icon: <Shield className="w-8 h-8" />, title: "Authenticity", desc: "100% certified gems" },
  { icon: <Gift className="w-8 h-8" />, title: "Gift Ready", desc: "Luxury gift boxes" }
]

const ServiceFeatures = () => {
  return (
    <section className="py-16 bg-[#faf9f8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="text-center">
              <div className="text-[#b76e79] flex justify-center mb-3">{feature.icon}</div>
              <h4 className="font-medium mb-1">{feature.title}</h4>
              <p className="text-sm text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServiceFeatures