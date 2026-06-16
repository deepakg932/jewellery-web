import React, { useState } from 'react'

const EmailSignup = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setTimeout(() => setSubscribed(false), 3000)
      setEmail('')
    }
  }

  return (
    <section className="py-20 bg-[#faf9f8]">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="section-title">Join the Inner Circle</h2>
        <p className="text-gray-500 mb-8">Be the first to know about new arrivals, exclusive offers, and styling tips</p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Your email address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-5 py-3 border border-gray-200 rounded-full focus:outline-none focus:border-[#b76e79]"
            required
          />
          <button type="submit" className="btn-primary">Subscribe</button>
        </form>
        {subscribed && (
          <p className="text-[#b76e79] text-sm mt-4 animate-fade-up">Thanks for subscribing! Check your inbox for 15% off.</p>
        )}
        <p className="text-xs text-gray-400 mt-4">No spam, unsubscribe anytime.</p>
      </div>
    </section>
  )
}

export default EmailSignup