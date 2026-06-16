import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  ShoppingBag,
  Heart,
  Settings,
  LogOut,
  Camera,
  Edit2,
  Save,
  X,
  Check,
  Truck,
  Package,
  CreditCard,
  Shield,
  ChevronRight,
  Star,
  Clock,
  DollarSign
} from 'lucide-react';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('orders');
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  
  // User data
  const [user, setUser] = useState({
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 98765 43210',
    address: '42, Luxury Apartments, Andheri East, Mumbai - 400069',
    joinDate: 'January 15, 2024',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop'
  });

  // Order history
  const orders = [
    {
      id: 'ORD-001',
      date: 'March 15, 2024',
      status: 'Delivered',
      items: 2,
      total: 899,
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=100&h=100&fit=crop',
      productName: 'Pearl Drop Earrings',
      tracking: 'DEL123456789'
    },
    {
      id: 'ORD-002',
      date: 'February 28, 2024',
      status: 'Shipped',
      items: 1,
      total: 1299,
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=100&h=100&fit=crop',
      productName: 'Diamond Solitaire Ring',
      tracking: 'DEL987654321'
    },
    {
      id: 'ORD-003',
      date: 'January 10, 2024',
      status: 'Delivered',
      items: 1,
      total: 399,
      image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=100&h=100&fit=crop',
      productName: 'Gold Chain Necklace',
      tracking: 'DEL456789123'
    }
  ];

  // Wishlist items
  const wishlist = [
    {
      id: 1,
      name: 'Emerald Tennis Bracelet',
      price: 699,
      originalPrice: 999,
      image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=200&h=200&fit=crop',
      inStock: true
    },
    {
      id: 2,
      name: 'Sapphire Pendant Set',
      price: 549,
      originalPrice: 799,
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=200&h=200&fit=crop',
      inStock: true
    },
    {
      id: 3,
      name: 'Ruby Stud Earrings',
      price: 299,
      originalPrice: 450,
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=200&h=200&fit=crop',
      inStock: false
    }
  ];

  // Addresses
  const addresses = [
    {
      id: 1,
      type: 'Home',
      address: '42, Luxury Apartments, Andheri East, Mumbai - 400069',
      isDefault: true
    },
    {
      id: 2,
      type: 'Work',
      address: 'Floor 5, Business Tower, Bandra Kurla Complex, Mumbai - 400051',
      isDefault: false
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Delivered': return 'text-green-600 bg-green-50';
      case 'Shipped': return 'text-blue-600 bg-blue-50';
      case 'Processing': return 'text-yellow-600 bg-yellow-50';
      case 'Cancelled': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setIsEditing(false);
    // Here you would typically make an API call
    alert('Profile updated successfully!');
  };

  const handleRemoveFromWishlist = (id) => {
    // Remove from wishlist logic
    alert('Item removed from wishlist');
  };

  const handleAddToCart = (item) => {
    alert(`${item.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-light text-gray-900">
            My <span className="font-semibold text-rose-500">Account</span>
          </h1>
          <div className="w-20 h-0.5 bg-gradient-to-r from-rose-500 to-amber-500 mt-2"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
              {/* Profile Summary */}
              <div className="p-6 text-center border-b border-gray-100">
                <div className="relative inline-block">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-rose-100"
                  />
                  <button className="absolute bottom-0 right-0 bg-rose-500 text-white p-1.5 rounded-full shadow-lg hover:bg-rose-600 transition">
                    <Camera size={14} />
                  </button>
                </div>
                <h3 className="font-semibold text-gray-800 mt-3">{user.name}</h3>
                <p className="text-sm text-gray-500">{user.email}</p>
                <p className="text-xs text-gray-400 mt-1 flex items-center justify-center gap-1">
                  <Calendar size={12} />
                  Joined {user.joinDate}
                </p>
              </div>

              {/* Navigation */}
              <nav className="p-4 space-y-1">
                {[
                  { id: 'orders', label: 'My Orders', icon: ShoppingBag, count: orders.length },
                  { id: 'wishlist', label: 'Wishlist', icon: Heart, count: wishlist.length },
                  { id: 'addresses', label: 'Addresses', icon: MapPin, count: addresses.length },
                  { id: 'profile', label: 'Profile Settings', icon: Settings },
                  { id: 'password', label: 'Change Password', icon: Shield }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 ${
                      activeTab === item.id
                        ? 'bg-rose-50 text-rose-600 font-medium'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-rose-500'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon size={18} />
                      <span className="text-sm">{item.label}</span>
                    </div>
                    {item.count !== undefined && (
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        activeTab === item.id
                          ? 'bg-rose-100 text-rose-600'
                          : 'bg-gray-100 text-gray-500'
                      }`}>
                        {item.count}
                      </span>
                    )}
                  </button>
                ))}
                
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-300 mt-4">
                  <LogOut size={18} />
                  <span className="text-sm">Logout</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                    <ShoppingBag size={22} className="text-rose-500" />
                    Order History
                  </h2>
                  
                  {orders.length === 0 ? (
                    <div className="text-center py-12">
                      <Package size={48} className="mx-auto text-gray-300 mb-4" />
                      <p className="text-gray-500">No orders yet</p>
                      <Link to="/shop" className="inline-block mt-4 text-rose-500 hover:text-rose-600">
                        Start Shopping →
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <div key={order.id} className="border border-gray-100 rounded-xl p-4 hover:shadow-md transition-shadow">
                          <div className="flex flex-wrap justify-between items-start mb-3">
                            <div>
                              <p className="font-semibold text-gray-800">{order.id}</p>
                              <p className="text-xs text-gray-400">{order.date}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </div>
                          
                          <div className="flex gap-4">
                            <img src={order.image} alt={order.productName} className="w-20 h-20 object-cover rounded-lg" />
                            <div className="flex-1">
                              <p className="font-medium text-gray-800">{order.productName}</p>
                              <p className="text-sm text-gray-500">Quantity: {order.items}</p>
                              <p className="text-rose-500 font-semibold mt-1">${order.total}</p>
                            </div>
                          </div>
                          
                          <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <Truck size={14} />
                              <span>Tracking: {order.tracking}</span>
                            </div>
                            <button className="text-sm text-rose-500 hover:text-rose-600 font-medium">
                              View Details →
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                  <Heart size={22} className="text-rose-500" />
                  My Wishlist ({wishlist.length})
                </h2>
                
                {wishlist.length === 0 ? (
                  <div className="text-center py-12">
                    <Heart size={48} className="mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-500">Your wishlist is empty</p>
                    <Link to="/shop" className="inline-block mt-4 text-rose-500 hover:text-rose-600">
                      Explore Collection →
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {wishlist.map((item) => (
                      <div key={item.id} className="flex gap-4 border border-gray-100 rounded-xl p-4 hover:shadow-md transition-all">
                        <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg" />
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-800">{item.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-rose-500 font-semibold">${item.price}</span>
                            <span className="text-sm text-gray-400 line-through">${item.originalPrice}</span>
                          </div>
                          {!item.inStock && (
                            <p className="text-xs text-red-500 mt-1">Out of Stock</p>
                          )}
                          <div className="flex gap-2 mt-3">
                            <button 
                              onClick={() => handleAddToCart(item)}
                              disabled={!item.inStock}
                              className={`flex-1 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                                item.inStock 
                                  ? 'bg-rose-500 text-white hover:bg-rose-600' 
                                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                              }`}
                            >
                              Add to Cart
                            </button>
                            <button 
                              onClick={() => handleRemoveFromWishlist(item.id)}
                              className="px-3 py-1.5 border border-gray-200 rounded-lg text-gray-500 hover:border-red-300 hover:text-red-500 transition"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                    <MapPin size={22} className="text-rose-500" />
                    Saved Addresses
                  </h2>
                  <button className="px-4 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition text-sm font-medium">
                    + Add New Address
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((address) => (
                    <div key={address.id} className={`border rounded-xl p-4 ${address.isDefault ? 'border-rose-200 bg-rose-50/30' : 'border-gray-200'}`}>
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-gray-800">{address.type}</span>
                          {address.isDefault && (
                            <span className="text-xs bg-rose-100 text-rose-600 px-2 py-0.5 rounded-full">Default</span>
                          )}
                        </div>
                        <button className="text-gray-400 hover:text-rose-500">
                          <Edit2 size={14} />
                        </button>
                      </div>
                      <p className="text-sm text-gray-600">{address.address}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Profile Settings Tab */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                    <Settings size={22} className="text-rose-500" />
                    Profile Settings
                  </h2>
                  {!isEditing && (
                    <button 
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2 px-4 py-2 text-rose-500 border border-rose-200 rounded-lg hover:bg-rose-50 transition"
                    >
                      <Edit2 size={16} />
                      Edit Profile
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        value={user.name}
                        onChange={(e) => setUser({...user, name: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-rose-500 focus:ring-2 focus:ring-rose-100 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input
                        type="email"
                        value={user.email}
                        onChange={(e) => setUser({...user, email: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-rose-500 focus:ring-2 focus:ring-rose-100 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                      <input
                        type="tel"
                        value={user.phone}
                        onChange={(e) => setUser({...user, phone: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-rose-500 focus:ring-2 focus:ring-rose-100 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                      <textarea
                        value={user.address}
                        onChange={(e) => setUser({...user, address: e.target.value})}
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-rose-500 focus:ring-2 focus:ring-rose-100 outline-none"
                      />
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button type="submit" className="px-6 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition flex items-center gap-2">
                        <Save size={16} />
                        Save Changes
                      </button>
                      <button 
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="px-6 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
                      <User size={18} className="text-rose-500 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Full Name</p>
                        <p className="font-medium text-gray-800">{user.name}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
                      <Mail size={18} className="text-rose-500 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Email Address</p>
                        <p className="font-medium text-gray-800">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
                      <Phone size={18} className="text-rose-500 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Phone Number</p>
                        <p className="font-medium text-gray-800">{user.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin size={18} className="text-rose-500 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Default Address</p>
                        <p className="font-medium text-gray-800">{user.address}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Change Password Tab */}
            {activeTab === 'password' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                  <Shield size={22} className="text-rose-500" />
                  Change Password
                </h2>
                
                <form className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-rose-500 focus:ring-2 focus:ring-rose-100 outline-none"
                      placeholder="Enter current password"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-rose-500 focus:ring-2 focus:ring-rose-100 outline-none"
                      placeholder="Enter new password"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-rose-500 focus:ring-2 focus:ring-rose-100 outline-none"
                      placeholder="Confirm new password"
                    />
                  </div>
                  <button className="px-6 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition">
                    Update Password
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ProfilePage;