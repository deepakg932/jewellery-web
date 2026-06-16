import React, { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const contactInfo = [
    { icon: <MapPin className="w-5 h-5" />, title: 'Visit Us', details: '5th Avenue, New York, NY 10001, USA' },
    { icon: <Phone className="w-5 h-5" />, title: 'Call Us', details: '+1 (555) 123-4567', href: 'tel:+15551234567' },
    { icon: <Mail className="w-5 h-5" />, title: 'Email Us', details: 'hello@luxebliss.com', href: 'mailto:hello@luxebliss.com' },
    { icon: <Clock className="w-5 h-5" />, title: 'Business Hours', details: 'Mon-Fri: 9AM-6PM | Sat: 10AM-4PM' }
  ]

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="section-title">Get in Touch</h1>
          <p className="section-subtitle">We'd love to hear from you. Our team is here to help.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-[#faf9f8] rounded-2xl p-8">
            <h2 className="text-xl font-light mb-6">Send us a Message</h2>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder="Your Name *" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#b76e79]" />
                <input type="email" placeholder="Email Address *" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#b76e79]" />
                <input type="text" placeholder="Subject" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#b76e79]" />
                <textarea rows={5} placeholder="Your Message *" required value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-xl resize-none focus:outline-none focus:border-[#b76e79]" />
                <button type="submit" className="btn-primary w-full justify-center"><Send className="w-4 h-4" /> Send Message</button>
              </form>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-medium mb-2">Message Sent!</h3>
                <p className="text-gray-500">We'll get back to you within 24 hours.</p>
              </div>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info, idx) => (
              <div key={idx} className="flex gap-4 p-6 bg-[#faf9f8] rounded-2xl">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#b76e79]">{info.icon}</div>
                <div>
                  <h3 className="font-medium mb-1">{info.title}</h3>
                  {info.href ? (
                    <a href={info.href} className="text-gray-500 hover:text-[#b76e79] transition">{info.details}</a>
                  ) : (
                    <p className="text-gray-500">{info.details}</p>
                  )}
                </div>
              </div>
            ))}
            <div className="bg-[#faf9f8] rounded-2xl p-6 h-64 flex items-center justify-center">
              <p className="text-gray-400">📍 Google Maps Integration</p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-12">
          <h2 className="text-2xl font-light text-center mb-8">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border rounded-xl"><h4 className="font-medium mb-1">How long does shipping take?</h4><p className="text-sm text-gray-500">Free shipping takes 5-7 business days. Express available for 2-3 days.</p></div>
            <div className="p-4 border rounded-xl"><h4 className="font-medium mb-1">Do you offer returns?</h4><p className="text-sm text-gray-500">Yes, we offer 30-day easy returns for unused items.</p></div>
            <div className="p-4 border rounded-xl"><h4 className="font-medium mb-1">Are your diamonds certified?</h4><p className="text-sm text-gray-500">All diamonds above 0.5ct come with GIA certification.</p></div>
            <div className="p-4 border rounded-xl"><h4 className="font-medium mb-1">Do you offer custom designs?</h4><p className="text-sm text-gray-500">Yes! Contact our design team for custom consultations.</p></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage