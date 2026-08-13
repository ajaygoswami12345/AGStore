import React from 'react'
import ProductSlider from '../Components/Home/slider/ProductSlider'
import ProductBanner from '../Components/Home/ProductBanner'
import LatestProduct from '../Components/Home/LatestProduct'
import Brands from '../Components/Home/Brands'
import Blog from '../Components/Home/Blog'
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
