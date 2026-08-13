import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../Api/api'
import LatestProduct from '../Components/Home/LatestProduct'
import SingleProduct from '../Components/SingleProduct/SingleProduct'
import Bredcrubs from '../Components/Layout/Bredcrubs'

const Product = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadProduct() {
      try {
        const data = await api.getProductById(id)
        setProduct(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      loadProduct()
    }
  }, [id])

  if (loading) {
    return <div className="container mx-auto px-4 py-10">Loading product...</div>
  }

  if (error) {
    return <div className="container mx-auto px-4 py-10 text-red-500">Error: {error}</div>
  }

  if (!product) {
    return <div className="container mx-auto px-4 py-10">Product not found.</div>
  }

  return (
    <>
      {/* Breadcrumbs */}
        <Bredcrubs name={product.title} />
      {/* Product info */}
      <SingleProduct product={product} />
      {/* Latest-products */}
      <LatestProduct />
    </>

  )
}

export default Product
