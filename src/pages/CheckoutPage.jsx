import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, CreditCard, Shield, Truck } from 'lucide-react'
import { useCart } from '../hooks/useCart'

const CheckoutPage = () => {
  const navigate = useNavigate()
  const { items, totalPrice, clearCart } = useCart()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zipCode: '',
    cardNumber: '', expiryDate: '', cvv: ''
  })

  const shipping = totalPrice > 500 ? 0 : 50
  const tax = totalPrice * 0.1
  const grandTotal = totalPrice + shipping + tax

  const handleSubmit = (e) => {
    e.preventDefault()
    if (step < 3) {
      setStep(step + 1)
    } else {
      alert('Order placed successfully! Thank you for your purchase.')
      clearCart()
      navigate('/')
    }
  }

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <Link to="/cart" className="inline-flex items-center gap-2 text-gray-400 hover:text-[#b76e79] transition mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Cart
        </Link>

        <h1 className="text-3xl font-light mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-[#faf9f8] rounded-2xl p-6">
              {/* Steps */}
              <div className="flex justify-between mb-8">
                {[1, 2, 3].map((num) => (
                  <div key={num} className="flex items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium ${step >= num ? 'bg-[#b76e79] text-white' : 'bg-white text-gray-400'}`}>
                      {num}
                    </div>
                    {num < 3 && <div className={`w-16 h-0.5 mx-2 ${step > num ? 'bg-[#b76e79]' : 'bg-gray-200'}`} />}
                  </div>
                ))}
              </div>

              <form onSubmit={handleSubmit}>
                {step === 1 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium mb-4">Contact Information</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="First Name *" required value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#b76e79]" />
                      <input type="text" placeholder="Last Name *" required value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#b76e79]" />
                      <input type="email" placeholder="Email *" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#b76e79]" />
                      <input type="tel" placeholder="Phone *" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#b76e79]" />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium mb-4">Shipping Address</h3>
                    <input type="text" placeholder="Address *" required value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#b76e79]" />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="City *" required value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#b76e79]" />
                      <input type="text" placeholder="State *" required value={formData.state} onChange={(e) => setFormData({...formData, state: e.target.value})} className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#b76e79]" />
                      <input type="text" placeholder="ZIP Code *" required value={formData.zipCode} onChange={(e) => setFormData({...formData, zipCode: e.target.value})} className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#b76e79]" />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium mb-4">Payment Information</h3>
                    <input type="text" placeholder="Card Number *" required value={formData.cardNumber} onChange={(e) => setFormData({...formData, cardNumber: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#b76e79]" />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="MM/YY *" required value={formData.expiryDate} onChange={(e) => setFormData({...formData, expiryDate: e.target.value})} className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#b76e79]" />
                      <input type="text" placeholder="CVV *" required value={formData.cvv} onChange={(e) => setFormData({...formData, cvv: e.target.value})} className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#b76e79]" />
                    </div>
                  </div>
                )}

                <button type="submit" className="btn-primary w-full justify-center mt-6">
                  {step === 3 ? 'Place Order' : 'Continue'}
                </button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#faf9f8] rounded-2xl p-6 sticky top-24">
              <h3 className="text-lg font-medium mb-4">Your Order</h3>
              {items.slice(0, 3).map((item) => (
                <div key={item.id} className="flex justify-between text-sm py-2">
                  <span>{item.name} x{item.quantity}</span>
                  <span>${(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              {items.length > 3 && <p className="text-sm text-gray-400">+{items.length - 3} more items</p>}
              <div className="border-t my-4 pt-4 space-y-2">
                <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>${totalPrice.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping}`}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Tax</span><span>${tax.toLocaleString()}</span></div>
              </div>
              <div className="flex justify-between text-lg font-semibold pt-2"><span>Total</span><span>${grandTotal.toLocaleString()}</span></div>
              <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mt-4"><Shield className="w-3 h-3" /> Secure SSL Encryption</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage