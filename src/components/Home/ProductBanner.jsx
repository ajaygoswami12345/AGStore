import React, { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ProductCategories } from '../../data/shopData'
import api from '../../api/api'
import cartImage from '../../assets/images/cat-image1.jpg'
import Product from '../../pages/Product'
const ProductBanner = () => {
  const [getCategorie,SetCategories] = useState([]);
   const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
   useEffect(() => {
      async function loadLatestProducts() {
        try {
          const data = await api.getCategories()
          SetCategories(data || [])
          console.log(data)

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
  return (
    /* Product banner section */
    <section id="product-banners">
      <div className="container mx-auto py-10">
        <div className="flex flex-wrap">
          {getCategorie.filter((iteam,i) => i <= 2).map((cat, index) => (
            <div className="w-full sm:w-1/3 px-4 mb-8" key={index}>
              <div className="category-banner relative overflow-hidden rounded-lg shadow-lg group">
                <img src={cartImage} alt={cat.name} className="w-full h-auto" />
                <div className="absolute inset-0 bg-gray-light/50"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">{cat.name}</h2>
                  <Link
                    to={`Product/categories/${cat.slug}`}
                    className="bg-primary hover:bg-transparent border border-transparent hover:border-white text-white hover:text-white font-semibold px-4 py-2 rounded-full inline-block"
                  >
                    Shop now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProductBanner
