
import { useCart } from '../context/CartContext'
const Cart = () => {
  const simbol = '$';
  const { cart, increaseQuantity, decreaseQuantity } = useCart()
  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0)
  const totalPrice = cart.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0)
  return (
    <>
      {/* Cart */}
      <section id="cart-page" className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-semibold mb-4">Shopping Cart</h1>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="md:w-3/4">
              <div className="bg-white rounded-lg shadow-md p-6 mb-4">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr>
                        <th className="text-center md:text-left font-semibold">
                          Product
                        </th>
                        <th className="text-center font-semibold">Price</th>
                        <th className="text-center font-semibold">Quantity</th>
                        <th className="text-center md:text-right font-semibold">
                          Total
                        </th>
                      </tr>
                    </thead>
                    <tbody id="cart-items">
                      {
                        cart.map((item) => (
                          <tr key={item.id} className="pb-4 border-b border-gray-line">
                            <td className="px-1 py-4">
                              <div className="flex items-center flex-col sm:flex-row text-center sm:text-left">
                                <img
                                  className="h-16 w-16 md:h-24 md:w-24 sm:mr-8 mb-4 sm:mb-0"
                                  src={item.image}
                                  alt="Product image"
                                />
                                <p className="text-sm md:text-base md:font-semibold">
                                  {item.title}
                                </p>
                              </div>
                            </td>
                            <td className="px-1 py-4 text-center">{`${simbol} ${item.price}`}</td>
                            <td className="px-1 py-4 text-center">
                              <div className="flex items-center justify-center">
                                <button onClick={() => decreaseQuantity(item.id)} className="cart-decrement border border-primary bg-primary text-white hover:bg-transparent hover:text-primary rounded-full w-10 h-10 flex items-center justify-center">
                                  -
                                </button>
                                <p className="quantity text-center w-8">{item.quantity}</p>
                                <button onClick={() => increaseQuantity(item.id)} className="cart-increment border border-primary bg-primary text-white hover:bg-transparent hover:text-primary rounded-full w-10 h-10 flex items-center justify-center">
                                  +
                                </button>
                              </div>
                            </td>
                            <td className="px-1 py-4 text-right">
                              {simbol} {(Number(item.price) * Number(item.quantity)).toFixed(2)}
                            </td>
                          </tr>
                        ))
                      }
                    </tbody>
                  </table>
                  <div className="px-1 flex flex-col lg:flex-row justify-between items-center mt-10">
                    <div className="flex items-center">
                      <input
                        type="text"
                        placeholder="Coupon code"
                        className="border border-gray-300 rounded-l-full py-2 px-4 focus:outline-none"
                      />
                      <button className="bg-primary text-white border border-primary hover:bg-transparent hover:text-primary rounded-r-full py-2 px-4">
                        Apply Coupon
                      </button>
                    </div>
                    <div className="mt-4 lg:mt-0 flex space-x-2">
                      <button className="bg-primary text-white border border-primary hover:bg-transparent hover:text-primary rounded-full py-2 px-4">
                        Empty Cart
                      </button>
                      <button className="bg-primary text-white border border-primary hover:bg-transparent hover:text-primary rounded-full py-2 px-4">
                        Update Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:w-1/4">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-lg font-semibold mb-4">Summary</h2>
                <div className="flex justify-between mb-4">
                  <p>Subtotal</p>
                  <p>{`${simbol} ${Math.floor(totalPrice, 2)}`}</p>
                </div>
                <div className="flex justify-between mb-2">
                  <p className="font-semibold">Total</p>
                  <p className="font-semibold">{`${simbol} ${Math.floor(totalPrice, 2)}`}</p>
                </div>
                <a
                  href="/checkout"
                  className="bg-primary text-white border hover:border-primary hover:bg-transparent hover:text-primary py-2 px-4 rounded-full mt-4 w-full text-center block"
                >
                  Proceed to checkout
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Cart
