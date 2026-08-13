import  {useState}  from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
const SingleProduct = ({ product }) => {
   const [selectedImage, setSelectedImage] = useState(
    product?.thumbnail ||
      product?.images?.[0] ||
      ""
  );
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState(false)
  const { addToCart } = useCart()


  if (!product) {
    return null
  }

  const imageList = Array.from(
    new Set([product.thumbnail, ...(product.images || [])].filter(Boolean))
  )

  const ratingValue = Number(product.rating || 0)
  const stars = Array.from({ length: 5 }, (_, index) => {
    const starValue = index + 1

    if (ratingValue >= starValue) {
      return (
        <span key={`star-${index}`} className="text-yellow-500 text-lg">
          ★
        </span>
      )
    }

    if (ratingValue >= starValue - 0.5) {
      return (
        <span key={`star-${index}`} className="text-yellow-500 text-lg opacity-60">
          ★
        </span>
      )
    }

    return (
      <span key={`star-${index}`} className="text-gray-300 text-lg">
        ☆
      </span>
    )
  })

  const handleQuantity = (action) => {
    if (action === 'plus') {
      setQuantity((prev) => prev + 1)
    } else if (action === 'minus' && quantity > 1) {
      setQuantity((prev) => prev - 1)
    }
  }
  const handleAddToCart = () => {
    const cartItem = {
      id: product.id,
      title: product.title,
      price: Number(product.price || 0),
      quantity,
      image: product.thumbnail || product.images?.[0] || '',
    }

    addToCart(cartItem)
    setIsAdded(true)
  }

  const totalPrice = Number(product.price || 0) * quantity

  return (
    <div>
      <section id="product-info">
        <div className="container mx-auto px-4">
          <div className="py-6">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="w-full lg:w-1/2">
                <div className="grid gap-4">
                  <div id="main-image-container">
                    <img
                      id="main-image"
                      className="h-auto w-full max-w-full rounded-lg object-cover object-center md:h-[480px]"
                      src={selectedImage || imageList[0] || ''}
                      alt={product.title}
                    />
                  </div>
                  {imageList.length > 0 && (
                    <div className="grid grid-cols-5 gap-4">
                      {imageList.slice(0, 5).map((image, index) => (
                        <img
                          key={`${image}-${index}`}
                          src={image}
                          alt={`${product.title} ${index + 1}`}
                          onClick={() => setSelectedImage(image)}
                          className="object-cover object-center max-h-30 max-w-full rounded-lg cursor-pointer border border-transparent transition hover:border-primary"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="w-full lg:w-1/2 flex flex-col justify-between">
                <div className="pb-8 border-b border-gray-line">
                  <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
                  <div className="flex items-center mb-8">
                    <div className="flex items-center">{stars}</div>
                    <span className="ml-2">({product.rating} Reviews)</span>
                    <Link to="#" className="ml-4 text-primary font-semibold">
                      Write a review
                    </Link>
                  </div>
                  <div className="mb-4 pb-4 border-b border-gray-line">
                    <p className="mb-2">
                      Brand:
                      <strong>
                        <span className="hover:text-primary"> {product.brand}</span>
                      </strong>
                    </p>
                    <p className="mb-2">
                      Product Sku:<strong> {product.sku}</strong>
                    </p>
                    <p className="mb-2">
                      Availability:<strong> {product.stock > 0 ? 'In Stock' : 'Out of Stock'}</strong>
                    </p>
                  </div>
                  <div className="text-2xl font-semibold mb-8">${totalPrice.toFixed(2)}</div>
                  <div className="flex items-center mb-8">
                    <button
                      onClick={() => handleQuantity('minus')}
                      className="bg-primary hover:bg-transparent border border-transparent hover:border-primary text-white hover:text-primary font-semibold w-10 h-10 rounded-full flex items-center justify-center focus:outline-none"
                    >
                      -
                    </button>
                    <input
                      id="quantity"
                      type="number"
                      value={quantity}
                      onChange={(e) => {
                        const value = Number(e.target.value)
                        if (Number.isFinite(value) && value > 0) {
                          setQuantity(value)
                        }
                      }}
                      className="w-16 py-2 text-center focus:outline-none"
                    />
                    <button
                      onClick={() => handleQuantity('plus')}
                      className="bg-primary hover:bg-transparent border border-transparent hover:border-primary text-white hover:text-primary font-semibold w-10 h-10 rounded-full focus:outline-none"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    className={`border font-semibold py-2 px-4 rounded-full transition-colors ${
                      isAdded
                        ? 'bg-green-600 border-green-600 text-white hover:bg-green-700'
                        : 'bg-primary border-transparent hover:bg-transparent hover:border-primary text-white hover:text-primary'
                    }`}
                  >
                    {isAdded ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Product Description</h3>
                  <p>{product.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SingleProduct
