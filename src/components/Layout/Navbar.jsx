import { useState } from 'react'
import logo from '../../assets/images/template-white-logo.png'
import searchIcon from '../../assets/images/search-icon.svg'
import cartIcon from '../../assets/images/cart-shopping.svg'
import { NavLink, Link } from 'react-router-dom'
import MinCart from '../Home/Products/MinCart'
import menuItems from '../../data/menu'
import useAuth from "../../hooks/useAuth";

const Navbar = ({ onToggleMobileMenu }) => {
  const [searchOpen, setSearchOpen] = useState(false)
  const {
    user,
    logout,
  } = useAuth();
  return (
    <>
      {/* Header */}
      <header className="bg-gray-dark sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center py-4">
          {/* Left section: Logo */}
          <Link to="/" className="flex items-center">
            <div>
              <img src={logo} alt="Logo" className="h-14 w-auto mr-4" />
            </div>
          </Link>
          {/* Hamburger menu (for mobile) */}
          <div className="flex lg:hidden">
            <button type="button" onClick={onToggleMobileMenu} className="text-white focus:outline-none">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
          {/* Center section: Menu */}
          <nav className="hidden lg:flex md:flex-grow justify-center">
            <ul className="flex justify-center space-x-4 text-white">
              {menuItems.map((item, index) => (
                <li key={index}>
                  <NavLink to={item.Path} className={({ isActive }) => (isActive ? 'active' : '')}>
                    {item.Label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          {/* Right section: Buttons (for desktop) */}
          <div className="hidden lg:flex items-center space-x-4 relative">
            {user ? (
              <>
              <Link
                to="/account"
                className="bg-primary border border-primary hover:bg-transparent text-white hover:text-primary font-semibold px-4 py-2 rounded-full inline-block"
              >
                Account
              </Link>
               <button
            onClick={logout}
            className="bg-primary text-white px-4 py-2 rounded-full"
          >
            Logout
          </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/register"
                  className="bg-primary border border-primary hover:bg-transparent text-white hover:text-primary font-semibold px-4 py-2 rounded-full inline-block"
                >
                  Register
                </NavLink>

                <NavLink
                  to="/login"
                  className="bg-primary border border-primary hover:bg-transparent text-white hover:text-primary font-semibold px-4 py-2 rounded-full inline-block"
                >
                  Login
                </NavLink>
              </>
            )}
            <div className="relative group cart-wrapper">
              <NavLink to="/cart">
                <img src={cartIcon} alt="Cart" className="h-6 w-6 group-hover:scale-120" />
              </NavLink>
              {/* Cart dropdown */}
              <MinCart />
            </div>
            <button type="button" onClick={() => setSearchOpen((prev) => !prev)} className="text-white hover:text-secondary group">
              <img src={searchIcon} alt="Search" className="h-6 w-6 transition-transform transform group-hover:scale-120" />
            </button>
            {/* Search field */}
            <div className={`${searchOpen ? '' : 'hidden'} absolute top-full right-0 mt-2 w-full bg-white shadow-lg p-2 rounded`}>
              <input type="text" className="w-full p-2 border border-gray-300 rounded" placeholder="Search for products..." />
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

export default Navbar
