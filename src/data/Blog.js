import fashionTrends from '../assets/images/fashion-trends.jpg'
import stylingTips from '../assets/images/stylisng-tips.jpg'
import customerStories from '../assets/images/customer-stories.jpg'
import catImage1 from '../assets/images/cat-image1.jpg'
import catImage5 from '../assets/images/cat-image5.jpg'

export const BlogsIteam = [
  {
    id: 1,
    category: 'Style',
    name: 'How to Build a Stylish Wardrobe',
    desc: 'Discover the essential pieces every wardrobe needs this season.',
    img: fashionTrends,
    buttontext: 'Read More',
    buttonLink: '/blog/1'
  },
  {
    id: 2,
    category: 'Trends',
    name: 'Top 10 Summer Trends',
    desc: 'See the hottest summer fashion trends and how to wear them.',
    img: stylingTips,
    buttontext: 'Read More',
    buttonLink: '/blog/2'
  },
  {
    id: 3,
    category: 'Sustainability',
    name: 'Sustainable Fashion Tips',
    desc: 'Learn easy ways to make your closet more eco-friendly.',
    img: customerStories,
    buttontext: 'Read More',
    buttonLink: '/blog/3'
  },
  {
    id: 4,
    category: 'Accessories',
    name: 'How to Accessorize for Every Occasion',
    desc: 'Find the perfect accessories to elevate your outfits.',
    img: catImage1,
    buttontext: 'Read More',
    buttonLink: '/blog/4'
  },
  {
    id: 5,
    category: 'Work Style',
    name: 'Styling Tips for Work-from-Home',
    desc: 'Comfortable and polished looks for your remote workday.',
    img: catImage5,
    buttontext: 'Read More',
    buttonLink: '/blog/5'
  }
]

export const BlogSingle = (Post_id) => BlogsIteam.filter((post) => post.id == Post_id);