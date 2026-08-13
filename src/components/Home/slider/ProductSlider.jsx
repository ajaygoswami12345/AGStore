import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation } from 'swiper/modules'
import { Link } from 'react-router-dom'
import { ProductsSlider } from '../../../data/shopData'

const ProductSlider = () => {
  return (
    <section id="product-slider">
      <Swiper
        className="main-slider"
        modules={[Autoplay, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation={true}
        breakpoints={{
          1024: {
            slidesPerView: 1,
          },
        }}
      >
        {ProductsSlider.map((product) => (
          <SwiperSlide key={product.id}>
            <img src={product.image} alt={product.name} />
            <div className="swiper-slide-content">
              <h2 className="text-3xl md:text-7xl font-bold text-white mb-2 md:mb-4">{product.heading}</h2>
              <p className="mb-4 text-white md:text-2xl">{product.description}</p>
              <Link
                to={product.buttonLink}
                className="bg-primary hover:bg-transparent text-white hover:text-white border border-transparent hover:border-white font-semibold px-4 py-2 rounded-full inline-block"
              >
                {product.buttonText}
              </Link>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}

export default ProductSlider
