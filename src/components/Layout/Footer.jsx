import React from 'react'
import { Link } from 'react-router-dom'
import logoImage from '../../assets/images/template-logo.png'
import paypalIcon from '../../assets/images/social_icons/paypal.svg'
import stripeIcon from '../../assets/images/social_icons/stripe.svg'
import visaIcon from '../../assets/images/social_icons/visa.svg'
import facebookIcon from '../../assets/images/social_icons/facebook.svg'
import twitterIcon from '../../assets/images/social_icons/twitter.svg'
import instagramIcon from '../../assets/images/social_icons/instagram.svg'
import pinterestIcon from '../../assets/images/social_icons/pinterest.svg'
import youtubeIcon from '../../assets/images/social_icons/youtube.svg'

const shopLinks = [
  { label: 'Shop', to: '/shop' },
  { label: 'Women', to: '/shop/women' },
  { label: 'Men', to: '/shop/men' },
  { label: 'Shoes', to: '/shop' },
  { label: 'Accessories', to: '/shop' },
]

const paymentIcons = [
  { alt: 'PayPal', src: paypalIcon },
  { alt: 'Stripe', src: stripeIcon },
  { alt: 'Visa', src: visaIcon },
]

const pageLinks = [
  { label: 'Shop', to: '/shop' },
  { label: 'Product', to: '/product' },
  { label: 'Checkout', to: '/checkout' },
  { label: '404', to: '/404' },
]

const accountLinks = [
  { label: 'Cart', to: '/cart' },
  { label: 'Registration', to: '/register' },
  { label: 'Login', to: '/login' },
]

const socialLinks = [
  { label: 'Facebook', href: '#', icon: facebookIcon },
  { label: 'Twitter', href: '#', icon: twitterIcon },
  { label: 'Instagram', href: '#', icon: instagramIcon },
  { label: 'Pinterest', href: '#', icon: pinterestIcon },
  { label: 'YouTube', href: '#', icon: youtubeIcon },
]

const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'FAQ', href: '#' },
]

const Footer = () => {
  return (
    /* Footer */
    <footer className="border-t border-gray-line">
      {/* Top part */}
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-wrap -mx-4">
          {/* Menu 1 */}
          <div className="w-full sm:w-1/6 px-4 mb-8">
            <h3 className="text-lg font-semibold mb-4">Shop</h3>
            <ul>
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Menu 2 */}
          <div className="w-full sm:w-1/6 px-4 mb-8">
            <h3 className="text-lg font-semibold mb-4">Pages</h3>
            <ul>
              {pageLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Menu 3 */}
          <div className="w-full sm:w-1/6 px-4 mb-8">
            <h3 className="text-lg font-semibold mb-4">Account</h3>
            <ul>
              {accountLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Social Media */}
          <div className="w-full sm:w-1/6 px-4 mb-8">
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <ul>
              {socialLinks.map((social) => (
                <li className="flex items-center mb-2" key={social.label}>
                  <img src={social.icon} alt={social.label} className="w-4 h-4 transition-transform transform hover:scale-110 mr-2" />
                  <a href={social.href} className="hover:text-primary">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Contact Information */}
          <div className="w-full sm:w-2/6 px-4 mb-8">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <p><img src={logoImage} alt="Logo" className="h-[60px] mb-4" /></p>
            <p>123 Street Name, Paris, France</p>
            <p className="text-xl font-bold my-4">Phone: (123) 456-7890</p>
            <a href="mailto:info@company.com" className="underline">Email: info@company.com</a>
          </div>
        </div>
      </div>

      {/* Bottom part */}
      <div className="py-6 border-t border-gray-line">
        <div className="container mx-auto px-4 flex flex-wrap justify-between items-center">
          {/* Copyright and Links */}
          <div className="w-full lg:w-3/4 text-center lg:text-left mb-4 lg:mb-0">
            <p className="mb-2 font-bold">&copy; 2024 Your Company. All rights reserved by <a href="https://github.com/spacemadev" target="_blank" rel="noreferrer" className="text-green-600">Maksim M</a> • Distributed by <a href="https://themewagon.com/" target="_blank" rel="noreferrer" className="text-green-600 font-bold">ThemeWagon</a></p>
            <ul className="flex justify-center lg:justify-start space-x-4 mb-4 lg:mb-0">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-sm mt-4">Your shop's description goes here. This is a brief introduction to your shop and what you offer.</p>
          </div>
          {/* Payment Icons */}
          <div className="w-full lg:w-1/4 text-center lg:text-right">
            {paymentIcons.map((payment) => (
              <img key={payment.alt} src={payment.src} alt={payment.alt} className="inline-block h-8 mr-2" />
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
