import React from 'react'
import { Shield, Truck, RotateCcw, CreditCard, Award, Headphones } from 'lucide-react'

const TrustSignals = () => {
  const signals = [
    { icon: <Shield className="w-6 h-6" />, label: 'Authenticity Guaranteed' },
    { icon: <Truck className="w-6 h-6" />, label: 'Free Shipping Over $500' },
    { icon: <RotateCcw className="w-6 h-6" />, label: '30-Day Returns' },
    { icon: <CreditCard className="w-6 h-6" />, label: 'Secure Payments' },
    { icon: <Award className="w-6 h-6" />, label: 'Lifetime Warranty' },
    { icon: <Headphones className="w-6 h-6" />, label: '24/7 Support' }
  ]

  return (
    <div className="bg-[#faf9f8] py-8 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-8">
          {signals.map((signal, idx) => (
            <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
              <span className="text-[#b76e79]">{signal.icon}</span>
              <span>{signal.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TrustSignals