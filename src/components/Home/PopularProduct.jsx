import React from 'react'

const PopularProduct = () => {
  return (
    /* Popular product section */
    <section id="popular-products">
        <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-8">Popular products</h2>
            <div className="flex flex-wrap -mx-4">
                {/* Product 1 */}
                <div className="w-full sm:w-1/2 lg:w-1/4 px-4 mb-8">
                  <div className="bg-white p-3 rounded-lg shadow-lg">
                    <img src="assets/images/products/1.jpg" alt="Product 1" className="w-full object-cover mb-4 rounded-lg" />
                    <a href="#" className="text-lg font-semibold mb-2">Summer black dress</a>
                    <p className="my-2">Women</p>
                    <div className="flex items-center mb-4">
                      <span className="text-lg font-bold text-primary">$19.99</span>
                      <span className="text-sm line-through ml-2">$24.99</span>
                    </div>
                    <button className="bg-primary border border-transparent hover:bg-transparent hover:border-primary text-white hover:text-primary font-semibold py-2 px-4 rounded-full w-full">Add to Cart</button>
                  </div>
                </div>
                {/* Product 2 */}
                <div className="w-full sm:w-1/2 lg:w-1/4 px-4 mb-8">
                  <div className="bg-white p-3 rounded-lg shadow-lg">
                    <img src="assets/images/products/2.jpg" alt="Product 2" className="w-full object-cover mb-4 rounded-lg" />
                    <a href="#" className="text-lg font-semibold mb-2">Black suit</a>
                    <p className=" my-2">Women</p>
                    <div className="flex items-center mb-4">
                      <span className="text-lg font-bold text-gray-900">$29.99</span>
                    </div>
                    <button className="bg-primary border border-transparent hover:bg-transparent hover:border-primary text-white hover:text-primary font-semibold py-2 px-4 rounded-full w-full">Add to Cart</button>
                  </div>
                </div>
                {/* Product 3 */}
                <div className="w-full sm:w-1/2 lg:w-1/4 px-4 mb-8">
                  <div className="bg-white p-3 rounded-lg shadow-lg">
                    <img src="assets/images/products/3.jpg" alt="Product 3" className="w-full object-cover mb-4 rounded-lg" />
                    <a href="#" className="text-lg font-semibold mb-2">Black long dress</a>
                    <p className=" my-2">Women, Accessories</p>
                    <div className="flex items-center mb-4">
                      <span className="text-lg font-bold text-gray-900">$15.99</span>
                      <span className="text-sm line-through  ml-2">$19.99</span>
                    </div>
                    <button className="bg-primary border border-transparent hover:bg-transparent hover:border-primary text-white hover:text-primary font-semibold py-2 px-4 rounded-full w-full">Add to Cart</button>
                  </div>
                </div>
                {/* Product 4 */}
                <div className="w-full sm:w-1/2 lg:w-1/4 px-4 mb-8">
                  <div className="bg-white p-3 rounded-lg shadow-lg">
                    <img src="assets/images/products/4.jpg" alt="Product 4" className="w-full object-cover mb-4 rounded-lg" />
                    <a href="#" className="text-lg font-semibold">Black leather jacket</a>
                    <p className="my-2">Women</p>
                    <div className="flex items-center mb-4">
                        <span className="text-lg font-bold text-primary">$39.99</span>
                        <span className="text-sm line-through ml-2">$49.99</span>
                    </div>
                    <button className="bg-primary border border-transparent hover:bg-transparent hover:border-primary text-white hover:text-primary font-semibold py-2 px-4 rounded-full w-full">Add to Cart</button>
                  </div>
                </div>
              </div>
        </div>
    </section>
  )
}

export default PopularProduct
