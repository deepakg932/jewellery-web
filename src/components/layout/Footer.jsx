import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  ChevronRight,
  Award,
  Shield,
  RotateCcw,
  CreditCard,
  Truck,
} from "lucide-react";
import {
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaYoutube,
  FaPinterest,
  FaTiktok,
  FaLinkedin,
} from "react-icons/fa";
import { apiService } from "../../services/api";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [footerMenus, setFooterMenus] = useState([]);
  const [socialLinks, setSocialLinks] = useState([]);
  const [contactInfo, setContactInfo] = useState({});
  const [loading, setLoading] = useState(true);

  // Fetch footer menus and social links from API
  useEffect(() => {
    const fetchFooterData = async () => {
      setLoading(true);
      try {
        // Fetch footer menus (menus with location === "footer")
        const menus = await apiService.getFooterMenus();
        setFooterMenus(menus);

        // Fetch social links
        const socials = await apiService.getActiveSocialLinks();
        setSocialLinks(socials);

        // Fetch contact information (optional)
        try {
          const contact = await apiService.getContactInfo();
          if (contact) {
            setContactInfo(contact);
          }
        } catch (error) {
          console.log("No contact info endpoint available");
        }
      } catch (error) {
        console.error("Error fetching footer data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFooterData();
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      console.log("Subscribing email:", email);
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
      setEmail("");
    }
  };

  // Get icon component by name
  const getSocialIcon = (platform) => {
    const name = platform?.toLowerCase() || "";
    if (name.includes("instagram")) return <FaInstagram className="w-4 h-4" />;
    if (name.includes("facebook")) return <FaFacebook className="w-4 h-4" />;
    if (name.includes("twitter") || name.includes("x"))
      return <FaTwitter className="w-4 h-4" />;
    if (name.includes("youtube")) return <FaYoutube className="w-4 h-4" />;
    if (name.includes("pinterest")) return <FaPinterest className="w-4 h-4" />;
    if (name.includes("tiktok")) return <FaTiktok className="w-4 h-4" />;
    if (name.includes("linkedin")) return <FaLinkedin className="w-4 h-4" />;
    return <FaInstagram className="w-4 h-4" />;
  };

  // Get path from menu
  const getMenuPath = (menu) => {
    const menuName = menu.name?.toLowerCase() || "";

    if (menuName === "home") return "/";
    if (menuName === "shop") return "/shop";
    if (menuName === "about us") return "/about";
    if (menuName === "contact us") return "/contact";
    if (menuName === "wishlist") return "/wishlist";
    if (menuName === "cart") return "/cart";
    if (menuName.includes("terms") || menuName.includes("condition"))
      return "/terms-and-conditions";
    if (menuName.includes("privacy")) return "/privacy";

    // For other menus, create a slug
    return `/page/${menu.name?.toLowerCase().replace(/ /g, "-")}`;
  };

  // Don't render if no footer data and not loading
  if (!loading && footerMenus.length === 0 && socialLinks.length === 0) {
    return null;
  }

  return (
    <footer className="bg-gray-600/10 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-8">
        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
            <div className="lg:col-span-1 space-y-4">
              <div className="h-8 w-32 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-20 w-full bg-gray-200 rounded animate-pulse"></div>
              <div className="h-10 w-full bg-gray-200 rounded animate-pulse"></div>
            </div>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-4">
                <div className="h-6 w-24 bg-gray-200 rounded animate-pulse"></div>
                <div className="space-y-2">
                  {[1, 2, 3].map((j) => (
                    <div
                      key={j}
                      className="h-4 w-32 bg-gray-200 rounded animate-pulse"
                    ></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Main Footer Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-block mb-4 group">
                <h3 className="text-2xl font-light tracking-wide transition-all duration-300 group-hover:tracking-wider">
                  LUXE<span className="text-amber-600">BLISS</span>
                </h3>
                <div className="h-px w-0 bg-amber-600 transition-all duration-300 group-hover:w-full mt-1"></div>
              </Link>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                Timeless elegance crafted for the modern soul. Each piece tells
                a story of love, artistry, and exceptional quality.
              </p>

              {/* Social Links - Dynamic from API */}
              {socialLinks.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                    Follow Us
                  </h4>
                  <div className="flex gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-gray-100 rounded-full text-gray-500 hover:bg-amber-600 hover:text-white transition-all duration-300 hover:scale-110"
                        aria-label={social.platform}
                      >
                        {getSocialIcon(social.platform)}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Links - From Footer Menus */}
            {footerMenus.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  Quick Links
                  <ChevronRight className="w-4 h-4 text-amber-600" />
                </h4>
                <ul className="space-y-2.5">
                  {footerMenus.map((menu) => (
                    <li key={menu.id}>
                      <Link
                        to={getMenuPath(menu)}
                        className="text-sm text-gray-500 hover:text-amber-600 transition-all duration-200 hover:translate-x-1 inline-block"
                      >
                        {menu.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Contact Us</h4>
              <ul className="space-y-3">
                {contactInfo.email && (
                  <li className="flex items-start gap-3 text-sm text-gray-500 group">
                    <Mail className="w-4 h-4 text-amber-600 mt-0.5 group-hover:scale-110 transition-transform" />
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="hover:text-amber-600 transition"
                    >
                      {contactInfo.email}
                    </a>
                  </li>
                )}
                {contactInfo.phone && (
                  <li className="flex items-start gap-3 text-sm text-gray-500 group">
                    <Phone className="w-4 h-4 text-amber-600 mt-0.5 group-hover:scale-110 transition-transform" />
                    <a
                      href={`tel:${contactInfo.phone}`}
                      className="hover:text-amber-600 transition"
                    >
                      {contactInfo.phone}
                    </a>
                  </li>
                )}
                {contactInfo.address && (
                  <li className="flex items-start gap-3 text-sm text-gray-500 group">
                    <MapPin className="w-4 h-4 text-amber-600 mt-0.5 group-hover:scale-110 transition-transform" />
                    <span>{contactInfo.address}</span>
                  </li>
                )}
                {/* Fallback contact info if API doesn't provide */}
                {!contactInfo.email &&
                  !contactInfo.phone &&
                  !contactInfo.address && (
                    <>
                      <li className="flex items-start gap-3 text-sm text-gray-500 group">
                        <Mail className="w-4 h-4 text-amber-600 mt-0.5 group-hover:scale-110 transition-transform" />
                        <a
                          href="mailto:hello@shriauram.com"
                          className="hover:text-amber-600 transition"
                        >
                          hello@shriauram.com
                        </a>
                      </li>
                      <li className="flex items-start gap-3 text-sm text-gray-500 group">
                        <Phone className="w-4 h-4 text-amber-600 mt-0.5 group-hover:scale-110 transition-transform" />
                        <a
                          href="tel:+911234567890"
                          className="hover:text-amber-600 transition"
                        >
                          +91 123 456 7890
                        </a>
                      </li>
                    </>
                  )}
              </ul>
            </div>

            {/* Newsletter Section */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Newsletter</h4>
              <p className="text-xs text-gray-500 mb-3">
                Subscribe to get special offers, new arrivals, and exclusive
                deals.
              </p>
              <form onSubmit={handleSubscribe} className="w-full">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email"
                      className="w-full pl-8 pr-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all duration-300 text-sm"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3 py-2 bg-gray-800 text-white rounded-lg hover:bg-amber-600 transition-all duration-300"
                  >
                    <Send className="w-3 h-3" />
                  </button>
                </div>
                {isSubmitted && (
                  <p className="text-xs text-green-600 mt-2 animate-fadeIn">
                    ✓ Subscribed successfully!
                  </p>
                )}
              </form>
            </div>
          </div>
        )}

        {/* Copyright Section */}
        <div className="pt-6 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center text-xs text-gray-500">
              <p>
                &copy; {new Date().getFullYear()} LUXE BLISS. All rights
                reserved.
              </p>
            </div>

            <div className="flex gap-6 text-xs text-gray-500">
              {footerMenus.slice(0, 3).map((menu) => (
                <Link
                  key={menu.id}
                  to={getMenuPath(menu)}
                  className="hover:text-amber-600 transition"
                >
                  {menu.name}
                </Link>
              ))}
              <Link to="/privacy" className="hover:text-amber-600 transition">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 bg-amber-600 text-white p-3 rounded-full shadow-lg hover:bg-amber-700 transition-all duration-300 hover:scale-110 z-40"
      >
        <ChevronRight className="w-5 h-5 rotate-[-90deg]" />
      </button>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
