import React from 'react'
import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus } from 'lucide-react'

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="flex gap-4 py-4 border-b">
      <Link to={`/product/${item.id}`} className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      </Link>
      <div className="flex-1">
        <Link to={`/product/${item.id}`}>
          <h3 className="font-medium hover:text-[#b76e79] transition">{item.name}</h3>
        </Link>
        <p className="text-sm text-gray-400">${item.price}</p>
        {item.selectedSize && <p className="text-xs text-gray-400">Size: {item.selectedSize}</p>}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center border rounded-full">
            <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center hover:bg-gray-100">
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-8 text-center text-sm">{item.quantity}</span>
            <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center hover:bg-gray-100">
              <Plus className="w-3 h-3" />
            </button>
          </div>
          <button onClick={() => onRemove(item.id)} className="text-red-400 hover:text-red-500">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="text-right">
        <span className="font-medium">${(item.price * item.quantity).toLocaleString()}</span>
      </div>
    </div>
  )
}

export default CartItem