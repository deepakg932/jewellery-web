import React, { useState } from 'react';
import { 
  Send, 
  Crown, 
  Sparkles, 
  Mail, 
  Phone, 
  User, 
  MessageCircle, 
  Calendar,
  Gem,
  Clock,
  CheckCircle,
  Shield,
  Star,
  ArrowRight,
  Heart,
  ChevronRight
} from 'lucide-react';
import toast from 'react-hot-toast';

const PageTitle = ({ title, description }) => {
  React.useEffect(() => {
    document.title = title || 'Luxe Bliss - Luxury Jewelry';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && description) {
      metaDescription.setAttribute('content', description);
    }
  }, [title, description]);
  
  return null;
};

const InquiryForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    enquiryType: 'custom',
    productInterest: '',
    budget: '',
    preferredDate: '',
    message: '',
    agreeToContact: true
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const enquiryTypes = [
    { value: 'custom', label: 'Custom Jewelry Design', icon: <Gem className="w-4 h-4" />, desc: 'Bring your unique vision to life' },
    { value: 'booking', label: 'Private Appointment', icon: <Calendar className="w-4 h-4" />, desc: 'Exclusive one-on-one consultation' },
    { value: 'general', label: 'General Enquiry', icon: <MessageCircle className="w-4 h-4" />, desc: 'Questions about our collections' },
    { value: 'wholesale', label: 'Wholesale / Partnership', icon: <Crown className="w-4 h-4" />, desc: 'Business collaboration opportunities' },
  ];

  const budgets = [
    { value: 'below-1lakh', label: 'Below ₹1,00,000' },
    { value: '1lakh-5lakh', label: '₹1,00,000 - ₹5,00,000' },
    { value: '5lakh-10lakh', label: '₹5,00,000 - ₹10,00,000' },
    { value: '10lakh-above', label: 'Above ₹10,00,000' },
  ];

  const productInterests = [
    'Necklaces', 'Rings', 'Earrings', 'Bracelets', 
    'Tiara / Headpiece', 'Bridal Set', 'Watches', 'Custom Design'
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      const enquiries = JSON.parse(localStorage.getItem('luxe_enquiries') || '[]');
      const newEnquiry = {
        ...formData,
        id: 'ENQ-' + Date.now(),
        date: new Date().toISOString(),
        status: 'pending'
      };
      enquiries.push(newEnquiry);
      localStorage.setItem('luxe_enquiries', JSON.stringify(enquiries));
      
      setIsSubmitting(false);
      setIsSubmitted(true);
      toast.success('Enquiry submitted successfully! Our luxury concierge will contact you soon.', {
        icon: '✨',
        duration: 5000,
        style: {
          background: '#FFFFFF',
          color: '#b76e79',
          border: '1px solid #b76e79',
        },
      });
      
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          enquiryType: 'custom',
          productInterest: '',
          budget: '',
          preferredDate: '',
          message: '',
          agreeToContact: true
        });
      }, 3000);
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <>
        <PageTitle title="Enquiry Submitted | Luxe Bliss" description="Your enquiry has been submitted successfully." />
        <div className="min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-rose-50 via-white to-amber-50">
          <div className="container mx-auto px-4 py-20">
            <div className="max-w-2xl mx-auto text-center animate-fade-in-up">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-12 border border-rose-100">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-rose-500/10 to-amber-500/10 rounded-full blur-3xl"></div>
                  <div className="relative w-24 h-24 bg-gradient-to-r from-rose-100 to-amber-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-scale-up">
                    <CheckCircle className="w-12 h-12 text-rose-500" />
                  </div>
                </div>
                <h1 className="text-3xl md:text-4xl font-light mb-4">
                  Enquiry <span className="font-semibold text-rose-500">Submitted!</span>
                </h1>
                <p className="text-gray-500 mb-6 leading-relaxed">
                  Thank you for your interest in Luxe Bliss. Our luxury concierge will review your enquiry 
                  and get back to you within 24 hours.
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-rose-500">
                  <Sparkles className="w-4 h-4" />
                  <span>A confirmation email has been sent to your inbox</span>
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageTitle 
        title="Enquiry | Custom Jewelry Consultation" 
        description="Request a consultation for custom jewelry design, private appointments, or general enquiries."
      />
      
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 py-16">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          {/* Animated Background Elements */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-10 w-72 h-72 bg-rose-500/5 rounded-full blur-3xl animate-pulse-slow"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
          </div>

          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-16 relative">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100/50 border border-rose-200 mb-6 animate-scale-in">
              <Crown className="w-4 h-4 text-rose-500" />
              <span className="text-rose-600 text-sm font-medium">Luxe Consultation</span>
              <Sparkles className="w-4 h-4 text-rose-500" />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-light mb-4 animate-fade-in-up">
              <span className="bg-gradient-to-r from-gray-800 to-rose-600 bg-clip-text text-transparent">Luxe</span> 
              <span className="text-rose-500"> Enquiry</span>
            </h1>
            
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto mb-6 animate-scale-up"></div>
            
            <p className="text-gray-500 text-lg animate-fade-in-up animation-delay-200">
              Share your vision with us. Whether it's a custom masterpiece, private viewing, 
              or general enquiry — our luxury concierge is at your service.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 md:p-8 border border-rose-100 animate-fade-in-up animation-delay-400">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-700 mb-2 transition-all group-hover:text-rose-500">
                      <User className="w-4 h-4 inline mr-1" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={`w-full bg-white border rounded-lg px-4 py-3 text-gray-800 transition-all outline-none ${
                        focusedField === 'name' 
                          ? 'border-rose-400 ring-2 ring-rose-100' 
                          : 'border-gray-200 hover:border-rose-300'
                      }`}
                      placeholder="Your full name"
                    />
                  </div>

                  {/* Email */}
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-700 mb-2 transition-all group-hover:text-rose-500">
                      <Mail className="w-4 h-4 inline mr-1" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={`w-full bg-white border rounded-lg px-4 py-3 text-gray-800 transition-all outline-none ${
                        focusedField === 'email' 
                          ? 'border-rose-400 ring-2 ring-rose-100' 
                          : 'border-gray-200 hover:border-rose-300'
                      }`}
                      placeholder="your@email.com"
                    />
                  </div>

                  {/* Phone */}
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-700 mb-2 transition-all group-hover:text-rose-500">
                      <Phone className="w-4 h-4 inline mr-1" />
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={`w-full bg-white border rounded-lg px-4 py-3 text-gray-800 transition-all outline-none ${
                        focusedField === 'phone' 
                          ? 'border-rose-400 ring-2 ring-rose-100' 
                          : 'border-gray-200 hover:border-rose-300'
                      }`}
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  {/* Enquiry Type */}
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-700 mb-2 transition-all group-hover:text-rose-500">
                      Enquiry Type *
                    </label>
                    <select
                      name="enquiryType"
                      value={formData.enquiryType}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition-all cursor-pointer hover:border-rose-300"
                    >
                      {enquiryTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Product Interest */}
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-700 mb-2 transition-all group-hover:text-rose-500">
                      <Gem className="w-4 h-4 inline mr-1" />
                      Product Interest
                    </label>
                    <select
                      name="productInterest"
                      value={formData.productInterest}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition-all cursor-pointer hover:border-rose-300"
                    >
                      <option value="">Select a category</option>
                      {productInterests.map(product => (
                        <option key={product} value={product}>{product}</option>
                      ))}
                    </select>
                  </div>

                  {/* Budget */}
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-700 mb-2 transition-all group-hover:text-rose-500">
                      Budget Range
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition-all cursor-pointer hover:border-rose-300"
                    >
                      <option value="">Select budget range</option>
                      {budgets.map(budget => (
                        <option key={budget.value} value={budget.value}>
                          {budget.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred Date */}
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-700 mb-2 transition-all group-hover:text-rose-500">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      Preferred Consultation Date
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition-all hover:border-rose-300"
                    />
                  </div>

                  {/* Message */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <MessageCircle className="w-4 h-4 inline mr-1" />
                      Your Message / Requirements *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition-all resize-none hover:border-rose-300"
                      placeholder="Describe your vision, requirements, or any specific questions you have for our team..."
                    />
                  </div>

                  {/* Terms */}
                  <div className="md:col-span-2">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        name="agreeToContact"
                        checked={formData.agreeToContact}
                        onChange={handleChange}
                        className="w-4 h-4 text-rose-500 border-gray-300 rounded focus:ring-rose-400"
                      />
                      <span className="text-sm text-gray-500 group-hover:text-gray-700 transition-colors">
                        I agree to be contacted by Luxe Bliss regarding my enquiry
                      </span>
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="mt-8">
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="group relative w-full bg-gradient-to-r from-rose-500 to-rose-600 text-white font-semibold tracking-wide py-4 px-8 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-rose-200 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin inline-block mr-2"></div>
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 inline mr-2 transition-transform group-hover:translate-x-1" />
                        Submit Enquiry
                        <ArrowRight className="w-5 h-5 inline ml-2 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                    <span className="absolute inset-0 -translate-x-full transform bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full"></span>
                  </button>
                </div>
              </form>
            </div>

            {/* Sidebar - Luxury Concierge */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Concierge Card */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-rose-100 animate-fade-in-up animation-delay-600">
                  <div className="text-center">
                    <div className="inline-flex p-3 bg-rose-100 rounded-full mb-4">
                      <Crown className="w-8 h-8 text-rose-500" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">
                      Luxe <span className="text-rose-500">Concierge</span>
                    </h3>
                    <div className="w-12 h-px bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto mb-6"></div>
                  </div>
                  
                  <div className="space-y-5">
                    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-rose-50 transition-all group">
                      <Phone className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="text-xs text-gray-500">CALL US</p>
                        <p className="text-rose-600 font-medium">+91 98765 43210</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-rose-50 transition-all group">
                      <Mail className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="text-xs text-gray-500">EMAIL US</p>
                        <p className="text-rose-600 font-medium">concierge@luxebliss.com</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-rose-50 transition-all group">
                      <Clock className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="text-xs text-gray-500">BUSINESS HOURS</p>
                        <p className="text-gray-700 text-sm">Mon-Sat: 10 AM - 7 PM</p>
                        <p className="text-gray-500 text-sm">Sunday: By Appointment</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Process Card */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-rose-100">
                  <h4 className="text-md font-bold mb-4 text-center">What Happens Next?</h4>
                  <div className="space-y-4">
                    {[
                      { step: 1, text: "Our team reviews your enquiry", icon: <Shield className="w-4 h-4" /> },
                      { step: 2, text: "We contact you within 24 hours", icon: <Phone className="w-4 h-4" /> },
                      { step: 3, text: "Schedule private consultation", icon: <Calendar className="w-4 h-4" /> },
                      { step: 4, text: "Begin your luxury journey", icon: <Crown className="w-4 h-4" /> }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 group cursor-pointer">
                        <div className="relative">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-rose-100 to-amber-100 border border-rose-200 flex items-center justify-center text-sm text-rose-600 font-bold group-hover:scale-110 transition-transform">
                            {item.step}
                          </div>
                          {idx < 3 && (
                            <div className="absolute left-1/2 -translate-x-1/2 top-full w-px h-3 bg-gradient-to-b from-rose-300 to-transparent"></div>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-600 group-hover:text-rose-600 transition-colors">
                            {item.text}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-rose-500 group-hover:translate-x-1 transition-all" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trust Badge */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 text-center border border-rose-100">
                  <div className="flex justify-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-rose-400 text-rose-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-500">Trusted by 10,000+ customers</p>
                  <Heart className="w-8 h-8 text-rose-200 mx-auto mt-3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes pulseSlow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.1);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-scale-in {
          animation: scaleIn 0.5s ease-out forwards;
        }

        .animate-scale-up {
          animation: scaleIn 0.5s ease-out forwards;
        }

        .animate-pulse-slow {
          animation: pulseSlow 4s ease-in-out infinite;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
        }

        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </>
  );
};

export default InquiryForm;