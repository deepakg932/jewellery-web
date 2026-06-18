import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  Menu,
  X,
  ShoppingBag,
  Heart,
  User,
  Search,
  ChevronDown,
  Sparkles,
  Gift,
  Truck,
} from "lucide-react";
import { apiService } from "../../services/api";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const searchRef = useRef(null);
  const { isAuthenticated, user, logout } = useAuth();

  // Fetch dynamic menus from API
  useEffect(() => {
    const fetchMenus = async () => {
      setLoading(true);
      const menus = await apiService.getHeaderMenus();
      
      // Convert menus to navigation links with support for dropdowns
      const navLinks = [];
      
      for (const menu of menus) {
        // Check if this menu has child menus (for dropdown)
        if (menu.children && menu.children.length > 0) {
          const dropdownItems = menu.children.map(child => ({
            name: child.name,
            path: getPathFromMenu(child),
            id: child.id,
          }));
          
          navLinks.push({
            id: menu.id,
            name: menu.name,
            path: "#",
            hasDropdown: true,
            dropdown: dropdownItems,
            icon: getIconForMenu(menu.name),
          });
        } else {
          navLinks.push({
            id: menu.id,
            name: menu.name,
            path: getPathFromMenu(menu),
            hasDropdown: false,
            icon: getIconForMenu(menu.name),
          });
        }
      }
      
      setMenuItems(navLinks);
      setLoading(false);
    };
    
    fetchMenus();
    
    // Load wishlist count from localStorage
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    setWishlistCount(wishlist.length);
    
    // Listen for wishlist updates
    const handleWishlistUpdate = () => {
      const updatedWishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
      setWishlistCount(updatedWishlist.length);
    };
    
    window.addEventListener("wishlistUpdated", handleWishlistUpdate);
    return () => window.removeEventListener("wishlistUpdated", handleWishlistUpdate);
  }, []);

  // Helper function to get path from menu
  const getPathFromMenu = (menu) => {
    const menuName = menu.name.toLowerCase();
    
    if (menuName === "home") return "/";
    if (menuName === "shop" || menuName === "collections") return "/shop";
    if (menuName === "wishlist") return "/wishlist";
    if (menuName === "about") return "/about";
    if (menuName === "contact") return "/contact";
    if (menuName === "cart") return "/cart";
    if (menuName === "profile") return "/profile";
    
    return `/page/${menu.name.toLowerCase().replace(/ /g, "-")}`;
  };

  // Helper function to get icon based on menu name
  const getIconForMenu = (menuName) => {
    const name = menuName.toLowerCase();
    if (name === "home") return "Home";
    if (name === "shop" || name === "collections") return "ShoppingBag";
    if (name === "wishlist") return "Heart";
    if (name === "about") return "Info";
    if (name === "contact") return "Mail";
    if (name === "account") return "User";
    return null;
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
  };

  // If loading, show skeleton
  if (loading) {
    return (
      <>
        {/* Top Announcement Bar Skeleton */}
        <div className="bg-gradient-to-r from-rose-50 to-amber-50 text-gray-700 text-xs py-2.5 px-6 text-center border-b border-rose-100">
          <div className="max-w-7xl mx-auto flex justify-center">
            <div className="h-4 w-64 bg-gray-200 rounded animate-pulse"></div>
          </div>
        </div>

        {/* Header Skeleton */}
        <header className="sticky top-0 z-50 bg-white shadow-sm py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-shrink-0">
                <div className="h-8 w-32 bg-gray-200 rounded animate-pulse"></div>
              </div>
              <div className="hidden lg:flex gap-6">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
                ))}
              </div>
              <div className="flex gap-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-5 h-5 bg-gray-200 rounded-full animate-pulse"></div>
                ))}
              </div>
            </div>
          </div>
        </header>
      </>
    );
  }

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-rose-50 to-amber-50 text-gray-700 text-xs py-2.5 px-6 text-center border-b border-rose-100">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-rose-400" />
              Free shipping worldwide
            </span>
            <span className="text-rose-300">|</span>
            <span className="flex items-center gap-1.5">
              <Gift className="w-3.5 h-3.5 text-amber-500" />
              30-day returns
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span className="font-medium">Sign up & get 15% off</span>
            <span className="hidden sm:inline">your first order</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg py-3"
            : "bg-white shadow-sm py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0 group">
              <div className="text-2xl sm:text-3xl font-light tracking-wide transition-all duration-300 group-hover:tracking-wider">
                LUXE<span className="text-rose-500">BLISS</span>
              </div>
              <div className="h-px w-0 bg-rose-400 transition-all duration-300 group-hover:w-full"></div>
            </Link>

            {/* Desktop Navigation - Dynamic from API */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {menuItems.map((link) => (
                <div key={link.id} className="relative group">
                  {link.hasDropdown ? (
                    <>
                      <button
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === link.name ? null : link.name,
                          )
                        }
                        onMouseEnter={() => setActiveDropdown(link.name)}
                        onMouseLeave={() => setActiveDropdown(null)}
                        className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-rose-500 transition-all duration-300 py-2"
                      >
                        {link.name}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === link.name ? "rotate-180" : ""}`}
                        />
                      </button>

                      {activeDropdown === link.name && (
                        <div
                          className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-fadeIn"
                          onMouseEnter={() => setActiveDropdown(link.name)}
                          onMouseLeave={() => setActiveDropdown(null)}
                        >
                          {link.dropdown.map((item) => (
                            <Link
                              key={item.id}
                              to={item.path}
                              className="block px-4 py-2.5 text-sm text-gray-600 hover:text-rose-500 hover:bg-rose-50 transition-all duration-200"
                              onClick={() => setActiveDropdown(null)}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={link.path}
                      className={`relative text-sm font-medium py-2 transition-all duration-300 ${
                        isActive(link.path)
                          ? "text-rose-500"
                          : "text-gray-700 hover:text-rose-500"
                      }`}
                    >
                      {link.name}
                      {isActive(link.path) && (
                        <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-rose-400 rounded-full"></span>
                      )}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-4 sm:gap-5">
              {/* Search */}
              <div ref={searchRef} className="relative hidden sm:block">
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="p-1.5 text-gray-600 hover:text-rose-500 transition-all duration-300 hover:scale-110"
                >
                  <Search className="w-5 h-5" />
                </button>

                {searchOpen && (
                  <div className="absolute right-0 top-full mt-3 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 animate-slideDown">
                    <input
                      type="text"
                      placeholder="Search for products..."
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all duration-300"
                      autoFocus
                    />
                  </div>
                )}
              </div>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative p-1.5 text-gray-600 hover:text-rose-500 transition-all duration-300 hover:scale-110"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 shadow-lg">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              {/* <Link
                to="/cart"
                className="relative p-1.5 text-gray-600 hover:text-rose-500 transition-all duration-300 hover:scale-110"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 shadow-lg">
                    {cartCount}
                  </span>
                )}
              </Link> */}

              {/* Account / User Menu */}
              <div className="relative">
                <Link
                  to={isAuthenticated ? "/profile" : "/login"}
                  // to="/profile"
                  className="p-1.5 text-gray-600 hover:text-rose-500 transition-all duration-300 hover:scale-110"
                >
                  {isAuthenticated && user?.name ? (
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center text-white text-xs font-semibold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                </Link>

                {/* User Dropdown Menu */}
                {userMenuOpen && isAuthenticated && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 border border-gray-100 z-50 animate-fadeIn">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="font-semibold text-gray-800">{user?.name}</p>
                      <p className="text-xs text-gray-500">{user?.email}</p>
                    </div>
                    <Link
                      to="/profile"
                      onClick={() => setUserMenuOpen(false)}
                      className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-rose-50 hover:text-rose-500 transition-colors flex items-center gap-2"
                    >
                      <User className="w-4 h-4" /> My Profile
                    </Link>
                    <Link
                      to="/wishlist"
                      onClick={() => setUserMenuOpen(false)}
                      className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-rose-50 hover:text-rose-500 transition-colors flex items-center gap-2"
                    >
                      <Heart className="w-4 h-4" /> My Wishlist
                    </Link>
                    <hr className="my-1" />
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                    >
                      <X className="w-4 h-4" /> Logout
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(true)}
                className="lg:hidden p-1.5 text-gray-700 hover:text-rose-500 transition-all duration-300"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="lg:hidden px-4 mt-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all duration-300"
            />
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 lg:hidden animate-fadeIn">
            <div className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl animate-slideInRight">
              {/* Mobile Menu Header */}
              <div className="p-6 flex justify-between items-center border-b border-gray-100">
                <div>
                  <div className="text-2xl font-light">
                    LUXE<span className="text-rose-500">BLISS</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Luxury essentials
                  </p>
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition-all duration-300"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Mobile Navigation - Dynamic */}
              <nav className="p-6 flex flex-col gap-2 overflow-y-auto max-h-[calc(100vh-200px)]">
                {menuItems.map((link) => (
                  <React.Fragment key={link.id}>
                    {link.hasDropdown ? (
                      <div className="mb-2">
                        <div className="text-base font-semibold text-gray-800 mb-3 px-3">
                          {link.name}
                        </div>
                        <div className="ml-2 flex flex-col gap-2">
                          {link.dropdown.map((item) => (
                            <Link
                              key={item.id}
                              to={item.path}
                              onClick={() => setIsMenuOpen(false)}
                              className="px-3 py-2 text-sm text-gray-600 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all duration-200"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link
                        to={link.path}
                        onClick={() => setIsMenuOpen(false)}
                        className={`px-3 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                          isActive(link.path)
                            ? "text-rose-500 bg-rose-50"
                            : "text-gray-700 hover:text-rose-500 hover:bg-gray-50"
                        }`}
                      >
                        {link.name}
                      </Link>
                    )}
                  </React.Fragment>
                ))}

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent my-4"></div>

                {/* Wishlist in Mobile */}
                <Link
                  to="/wishlist"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-3 py-3 text-base font-medium text-gray-700 hover:text-rose-500 hover:bg-gray-50 rounded-lg transition-all duration-200 flex items-center gap-3"
                >
                  <Heart className="w-5 h-5" />
                  Wishlist
                  {wishlistCount > 0 && (
                    <span className="ml-auto bg-rose-500 text-white text-xs rounded-full px-2 py-0.5">
                      {wishlistCount}
                    </span>
                  )}
                </Link>

                {/* Cart in Mobile */}
                <Link
                  to="/cart"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-3 py-3 text-base font-medium text-gray-700 hover:text-rose-500 hover:bg-gray-50 rounded-lg transition-all duration-200 flex items-center gap-3"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Cart
                  {cartCount > 0 && (
                    <span className="ml-auto bg-rose-500 text-white text-xs rounded-full px-2 py-0.5">
                      {cartCount}
                    </span>
                  )}
                </Link>

                {/* Account in Mobile */}
                {!isAuthenticated ? (
                  <button
                    onClick={() => {
                      setShowAuth?.(true);
                      setIsMenuOpen(false);
                    }}
                    className="px-3 py-3 text-base font-medium text-rose-500 hover:bg-rose-50 rounded-lg transition-all duration-200 flex items-center gap-3"
                  >
                    <User className="w-5 h-5" />
                    Login / Signup
                  </button>
                ) : (
                  <>
                    <Link
                      to="/account"
                      onClick={() => setIsMenuOpen(false)}
                      className="px-3 py-3 text-base font-medium text-gray-700 hover:text-rose-500 hover:bg-gray-50 rounded-lg transition-all duration-200 flex items-center gap-3"
                    >
                      <User className="w-5 h-5" />
                      My Account
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="px-3 py-3 text-base font-medium text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 flex items-center gap-3"
                    >
                      <X className="w-5 h-5" />
                      Logout
                    </button>
                  </>
                )}

                {/* Contact Info */}
                <div className="mt-4 p-4 bg-gradient-to-r from-rose-50 to-amber-50 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">Need assistance?</p>
                  <a
                    href="mailto:hello@luxebliss.com"
                    className="text-sm font-medium text-rose-500 hover:text-rose-600"
                  >
                    hello@luxebliss.com
                  </a>
                </div>
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
        
        .animate-slideInRight {
          animation: slideInRight 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default Header;