import React, { useState } from 'react'
import { User, Package, Heart, MapPin, Settings, LogOut, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const AccountPage = () => {
  const [activeTab, setActiveTab] = useState('orders')

  const tabs = [
    { id: 'orders', label: 'Orders', icon: <Package className="w-4 h-4" /> },
    { id: 'wishlist', label: 'Wishlist', icon: <Heart className="w-4 h-4" /> },
    { id: 'addresses', label: 'Addresses', icon: <MapPin className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> }
  ]

  const orders = [
    { id: '#LB-2024-001', date: 'Dec 15, 2024', total: 899, status: 'Delivered', items: 1 },
    { id: '#LB-2024-002', date: 'Dec 10, 2024', total: 399, status: 'Processing', items: 1 }
  ]

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-8">
          <User className="w-6 h-6 text-[#b76e79]" />
          <h1 className="text-3xl font-light">My Account</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-[#faf9f8] rounded-2xl p-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-[#b76e79]/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <User className="w-10 h-10 text-[#b76e79]" />
                </div>
                <h3 className="font-medium">Sarah Johnson</h3>
                <p className="text-sm text-gray-400">sarah@email.com</p>
              </div>
              <div className="space-y-2">
                {tabs.map((tab) => (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center justify-between p-3 rounded-xl transition ${activeTab === tab.id ? 'bg-[#b76e79] text-white' : 'hover:bg-gray-100'}`}>
                    <div className="flex items-center gap-2">{tab.icon}<span>{tab.label}</span></div>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ))}
                <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-gray-100 text-red-500">
                  <div className="flex items-center gap-2"><LogOut className="w-4 h-4" /><span>Logout</span></div>
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="bg-[#faf9f8] rounded-2xl p-6">
              {activeTab === 'orders' && (
                <div>
                  <h2 className="text-xl font-light mb-4">Order History</h2>
                  {orders.map((order) => (
                    <div key={order.id} className="bg-white rounded-xl p-4 mb-3">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div><p className="font-medium">{order.id}</p><p className="text-sm text-gray-400">{order.date}</p></div>
                        <div className="text-right"><p className="font-semibold">${order.total}</p><span className={`text-xs px-2 py-1 rounded-full ${order.status === 'Delivered' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>{order.status}</span></div>
                      </div>
                      <div className="mt-3 flex justify-between items-center"><p className="text-sm text-gray-400">{order.items} item(s)</p><button className="text-[#b76e79] text-sm hover:underline">View Details</button></div>
                    </div>
                  ))}
                </div>
              )}
              {activeTab === 'wishlist' && <div><h2 className="text-xl font-light mb-4">Wishlist</h2><p className="text-gray-400">No items in wishlist. <Link to="/shop" className="text-[#b76e79]">Start shopping →</Link></p></div>}
              {activeTab === 'addresses' && <div><h2 className="text-xl font-light mb-4">Saved Addresses</h2><div className="bg-white rounded-xl p-4"><p className="font-medium">Default Address</p><p className="text-sm text-gray-500 mt-1">Sarah Johnson<br />123 Main St<br />New York, NY 10001<br />United States</p><button className="text-[#b76e79] text-sm mt-2">Edit</button></div><button className="text-[#b76e79] text-sm mt-3">+ Add New Address</button></div>}
              {activeTab === 'settings' && (<div><h2 className="text-xl font-light mb-4">Account Settings</h2><form className="space-y-4"><input type="text" placeholder="Name" defaultValue="Sarah Johnson" className="w-full px-4 py-3 border border-gray-200 rounded-xl" /><input type="email" placeholder="Email" defaultValue="sarah@email.com" className="w-full px-4 py-3 border border-gray-200 rounded-xl" /><input type="tel" placeholder="Phone" defaultValue="+1 234 567 8900" className="w-full px-4 py-3 border border-gray-200 rounded-xl" /><button type="submit" className="btn-primary">Save Changes</button></form></div>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AccountPage