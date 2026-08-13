import slideFive from '../assets/images/main-slider/5.jpg'
import slideTwo from '../assets/images/main-slider/2.png'
import slideFour from '../assets/images/main-slider/4.jpg'
import Cart1 from '../assets/images/cat-image1.jpg'
import Cart2 from '../assets/images/cat-image4.jpg'
import Cart3 from '../assets/images/cat-image5.jpg'

export const ProductCategories = [
  {
    id: 1,
    name: 'Men',
    image: Cart1,
    link: '/shop/men',
  },
  {
    id: 2,
    name: 'Women',
    image: Cart2,
    link: '/shop/women',
  },
  {
    id: 3,
    name: 'Accessories',
    image: Cart3,
    link: '/shop/accessories',
  },
]

export const ProductsSlider = [
  {
    id: 1,
    name: 'Product 1',
    price: 29.99,
    image: slideFive,
    heading: 'Summer Collection',
    description: 'Discover our latest summer collection with vibrant colors and stylish designs.',
    buttonText: 'Shop Now',
    buttonLink: '/shop',
  },
  {
    id: 2,
    name: 'Product 2',
    price: 49.99,
    image: slideTwo,
    heading: 'Winter Collection',
    description: 'Stay warm and fashionable with our exclusive winter collection.',
    buttonText: 'Shop Now',
    buttonLink: '/shop',
  },
  {
    id: 3,
    name: 'Product 3',
    price: 19.99,
    image: slideFour,
    heading: 'Spring Collection',
    description: 'Embrace the freshness of spring with our new arrivals.',
    buttonText: 'Shop Now',
    buttonLink: '/shop',
  },
  
]

export const LatestProducts = [
     {
    id: 1,
    name: 'Product 1',
    price: 29.99,
     discountprice: 15,
    image: slideFive,
    heading: 'Summer Collection',
    description: 'Discover our latest summer collection with vibrant colors and stylish designs.',
    buttonText: 'Shop Now',
    buttonLink: '/shop',
  },
  {
    id: 2,
    name: 'Product 2',
    price: 49.99,
     discountprice: 15,
    image: slideTwo,
    heading: 'Winter Collection',
    description: 'Stay warm and fashionable with our exclusive winter collection.',
    buttonText: 'Shop Now',
    buttonLink: '/shop',
  },
  {
    id: 3,
    name: 'Product 3',
    price: 19.99,
     discountprice: 15,
    image: slideFour,
    heading: 'Spring Collection',
    description: 'Embrace the freshness of spring with our new arrivals.',
    buttonText: 'Shop Now',
    buttonLink: '/shop',
  },
  {
    id: 4,
    name: 'Product 4',
    price: 19.99,
    discountprice: 15,
    image: slideFour,
    heading: 'Spring Collection',
    description:' of spring with our new arrivals.',
    buttonText: 'Shop Now',
    buttonLink: '/shop',
  },
  
]
