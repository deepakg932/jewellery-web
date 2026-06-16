import React, { useState } from 'react'
import { Shield, Gem, Truck, RotateCcw, Clock, Award } from 'lucide-react'

const ProductInfo = ({ product }) => {
  const [activeTab, setActiveTab] = useState('details')

  const tabs = [
    { id: 'details', label: 'Details' },
    { id: 'care', label: 'Care Instructions' },
    { id: 'shipping', label: 'Shipping & Returns' }
  ]

  const specifications = [
    { label: 'Material', value: product.metal || '18K Gold' },
    { label: 'Gemstone', value: product.gemstone || 'Natural Diamond' },
    { label: 'Weight', value: product.weight || '3.5g' },
    { label: 'Dimensions', value: product.dimensions || '15mm x 12mm' },
    { label: 'SKU', value: product.sku || 'LB-2024-001' },
    { label: 'Origin', value: 'Ethically Sourced' }
  ]

  const careInstructions = [
    { icon: <Gem className="w-5 h-5" />, title: "Cleaning", desc: "Wipe gently with soft cloth after each wear" },
    { icon: <Shield className="w-5 h-5" />, title: "Storage", desc: "Keep in original box, separate from other jewelry" },
    { icon: <Clock className="w-5 h-5" />, title: "Maintenance", desc: "Professional cleaning every 6 months" }
  ]

  return (
    <div className="mt-12">
      <div className="flex border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 font-medium transition ${activeTab === tab.id ? 'text-[#b76e79] border-b-2 border-[#b76e79]' : 'text-gray-400 hover:text-gray-600'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="py-8">
        {activeTab === 'details' && (
          <div>
            <p className="text-gray-500 mb-6 leading-relaxed">
              {product.fullDescription || "Each piece in our collection is meticulously crafted by master artisans who bring decades of experience to every creation. The attention to detail ensures that every curve, setting, and finish meets our uncompromising standards of quality."}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#faf9f8] rounded-2xl p-6">
              {specifications.map((spec, idx) => (
                <div key={idx} className="flex justify-between py-2 border-b border-gray-200 last:border-0">
                  <span className="text-gray-500">{spec.label}</span>
                  <span className="font-medium">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'care' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {careInstructions.map((item, idx) => (
              <div key={idx} className="text-center p-6 bg-[#faf9f8] rounded-2xl">
                <div className="text-[#b76e79] flex justify-center mb-3">{item.icon}</div>
                <h4 className="font-medium mb-2">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'shipping' && (
          <div className="space-y-4">
            <div className="flex gap-4 p-4 bg-[#faf9f8] rounded-xl">
              <Truck className="w-6 h-6 text-[#b76e79] flex-shrink-0" />
              <div>
                <h4 className="font-medium mb-1">Free Express Shipping</h4>
                <p className="text-sm text-gray-500">Free worldwide shipping on orders over $500. Delivery within 5-7 business days.</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-[#faf9f8] rounded-xl">
              <RotateCcw className="w-6 h-6 text-[#b76e79] flex-shrink-0" />
              <div>
                <h4 className="font-medium mb-1">Easy Returns</h4>
                <p className="text-sm text-gray-500">30-day return policy. Items must be unused and in original packaging.</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-[#faf9f8] rounded-xl">
              <Award className="w-6 h-6 text-[#b76e79] flex-shrink-0" />
              <div>
                <h4 className="font-medium mb-1">Lifetime Warranty</h4>
                <p className="text-sm text-gray-500">Covering manufacturing defects. Complimentary cleaning and inspection.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductInfo