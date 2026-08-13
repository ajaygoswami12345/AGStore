import React from 'react'
import { Link } from 'react-router-dom'
import { BlogsIteam } from '../../data/Blog'

const Blog = () => {
  return (
    /* Blog section */
    <section className="py-16">
      <div className="text-center mb-12 lg:mb-20">
        <h2 className="text-5xl font-bold mb-4">Discover <span className="text-primary">Our</span> Blog</h2>
        <p className="my-7">Stay updated with the latest trends, tips, and stories in the world of fashion</p>
      </div>
      <div className="relative items-center w-full px-5 py-12 mx-auto md:px-12 lg:px-24 max-w-7xl">
        <div className="grid w-full grid-cols-1 gap-6 mx-auto lg:grid-cols-3">
          {BlogsIteam.map((post) => (
            <div className="flex flex-col p-6 bg-white rounded-xl shadow-lg" key={post.id}>
              <img className="object-cover object-center w-full mb-8 rounded-xl" src={post.img} alt={post.name} />
              <h2 className="mb-2 text-xs font-semibold tracking-widest text-primary uppercase">{post.category}</h2>
              <h1 className="mb-4 text-2xl font-semibold leading-none tracking-tighter text-gray-dark lg:text-3xl">{post.name}</h1>
              <p className="flex-grow text-base font-medium leading-relaxed text-gray-txt">{post.desc}</p>
              <div className="mt-8">
                <Link
                  to={post.buttonLink}
                  className="bg-primary border border-transparent hover:bg-transparent hover:border-primary text-white hover:text-primary font-semibold py-2 px-4 rounded-full inline-block"
                >
                  {post.buttontext}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Blog
