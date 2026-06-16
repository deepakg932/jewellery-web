import React from 'react'
import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react'
import { useCart } from '../hooks/useCart'

const CartPage = () => {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart()
  const shipping = totalPrice > 500 ? 0 : 50
  const tax = totalPrice * 0.1
  const grandTotal = totalPrice + shipping + tax

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-20 h-20 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-light mb-2">Your cart is empty</h2>
          <p className="text-gray-400 mb-6">Looks like you haven't added any items yet.</p>
          <Link to="/shop" className="btn-primary">Start Shopping</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <Link to="/shop" className="inline-flex items-center gap-2 text-gray-400 hover:text-[#b76e79] transition mb-6">
          <ArrowLeft className="w-4 h-4" /> Continue Shopping
        </Link>

        <h1 className="text-3xl font-light mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white border rounded-2xl overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-4 p-4 bg-gray-50 text-sm font-medium text-gray-500">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              {items.map((item) => (
                <div key={item.id} className="border-t p-4">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    <div className="md:col-span-6 flex gap-4">
                      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                      <div>
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="text-sm text-gray-400">${item.price}</p>
                        {item.selectedSize && <p className="text-xs text-gray-400">Size: {item.selectedSize}</p>}
                      </div>
                    </div>
                    <div className="md:col-span-2 text-center">${item.price}</div>
                    <div className="md:col-span-2 flex justify-center">
                      <div className="flex items-center border rounded-full">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center hover:bg-gray-100">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-10 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center hover:bg-gray-100">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div className="md:col-span-2 text-right flex justify-between items-center md:block">
                      <span className="font-medium">${(item.price * item.quantity).toLocaleString()}</span>
                      <button onClick={() => removeFromCart(item.id)} className="ml-4 text-red-400 hover:text-red-500">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#faf9f8] rounded-2xl p-6 sticky top-24">
              <h3 className="text-lg font-medium mb-4">Order Summary</h3>
              <div className="space-y-3 pb-4 border-b">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span>${totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping}`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Tax (10%)</span>
                  <span>${tax.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex justify-between text-lg font-semibold pt-4">
                <span>Total</span>
                <span>${grandTotal.toLocaleString()}</span>
              </div>
              <p className="text-xs text-gray-400 mt-2 text-center">Free shipping on orders over $500</p>
              <Link to="/inquiry" className="btn-primary w-full justify-center mt-6">Request Quote</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage