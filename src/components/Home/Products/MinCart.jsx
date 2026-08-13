import React from 'react'
import { useCart } from '../../../context/CartContext'

const MinCart = () => {
  const { cart, removeFromCart } = useCart()

  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0)
  const totalPrice = cart.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0)

  return (
    <div className="absolute right-0 mt-1 w-80 bg-white shadow-lg p-4 rounded hidden group-hover:block">
      <div className="space-y-4">
        {cart.length > 0 ? (
          cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between pb-4 border-b border-gray-line last:border-b-0">
              <div className="flex items-center">
                <img
                  src={item.image || '/assets/images/single-product/1.jpg'}
                  alt={item.title}
                  className="h-12 w-12 object-cover rounded mr-2"
                />
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm">Quantity: {item.quantity}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">${((item.price || 0) * (item.quantity || 1)).toFixed(2)}</p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-sm text-red-500 hover:text-red-700 mt-1"
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500">Your cart is empty.</p>
        )}
      </div>

      <div className="mt-4 border-t border-gray-line pt-4">
        <div className="flex items-center justify-between mb-3">
          <span className="font-semibold">Items: {totalItems}</span>
          <span className="font-semibold">Total: ${totalPrice.toFixed(2)}</span>
        </div>
        <a
          href="/cart"
          className="block text-center border border-primary bg-primary hover:bg-transparent text-white hover:text-primary py-2 rounded-full font-semibold"
        >
          Go to Cart
        </a>
      </div>
    </div>
  )
}

export default MinCart