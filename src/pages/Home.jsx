import React from 'react'
import ProductSlider from '../components/Home/slider/ProductSlider'
import ProductBanner from '../components/Home/ProductBanner'
import LatestProduct from '../components/Home/LatestProduct'
import Brands from '../components/Home/Brands'
import Blog from '../components/Home/Blog'
const Home = () => {
  return (
    <div>
      <ProductSlider />
      <ProductBanner />
      <LatestProduct />
      <Blog />
    </div>
  )
}

export default Home
