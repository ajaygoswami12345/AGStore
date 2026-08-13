import { useEffect, useState } from 'react'
import { LatestProducts } from '../../data/shopData'
import { Link } from 'react-router-dom'
import api from '../../api/api'
import { useCart } from '../../context/CartContext'

const LatestProduct = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { addToCart } = useCart()

  useEffect(() => {
    async function loadLatestProducts() {
      try {
        const data = await api.getProducts(4)
        setProducts(data.products || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadLatestProducts()
  }, [])

  if (loading) {
    return (
      <section id="latest-products" className="py-10">
        <div className="container mx-auto px-4">
          <p>Loading latest products...</p>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section id="latest-products" className="py-10">
        <div className="container mx-auto px-4">
          <p className="text-red-500">Error loading products: {error}</p>
        </div>
      </section>
    )
  }

  const displayProducts = products.length ? products : LatestProducts

  const handleAddToCart = (product) => {
    const cartItem = {
      id: product.id,
      title: product.title,
      price: Number(product.price || 0),
      quantity: 1,
      image: product.thumbnail || product.images?.[0] || '',
    }

    addToCart(cartItem)
  }

  return (
    /* Latest product section */
    <section id="latest-products" className="py-10">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-8">Latest products</h2>
        <div className="flex flex-wrap -mx-4">
          {/* Product 1 */}
          {
            displayProducts.map((product) => (
              <div className="w-full sm:w-1/2 lg:w-1/4 px-4 mb-8" key={product.id}>
                <div className="bg-white p-3 rounded-lg shadow-lg">
                  <img src={product.thumbnail} alt={product.title} className="w-full object-cover mb-4 rounded-lg" />
                  <Link to={`/product/${product.id}`} className="text-lg font-semibold mb-2 block">
                    {product.title}
                  </Link>
                  <div className="flex items-center mb-4">
                    <span className="text-lg font-bold text-primary">${product.price}</span>
                    <span className="text-sm line-through ml-2">{product.discountPercentage}%</span>
                  </div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="bg-primary border border-transparent hover:bg-transparent hover:border-primary text-white hover:text-primary font-semibold py-2 px-4 rounded-full w-full"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))
          }

        </div>
      </div>
    </section>
  )
}

export default LatestProduct
