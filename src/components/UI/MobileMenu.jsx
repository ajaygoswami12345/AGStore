import { NavLink } from 'react-router-dom'
import menuItems from '../../data/menu'

const MobileMenu = ({ isOpen, onClose }) => {
  return (
    <nav id="mobile-menu-placeholder" className={`${isOpen ? '' : 'hidden'} mobile-menu flex-col items-center space-y-8 lg:hidden`}>
      <ul className="w-full">
        {menuItems.map((item, index) => (
          <li key={index}>
            <NavLink
              to={item.Path}
              onClick={onClose}
              className="hover:text-secondary font-bold block py-2"
            >
              {item.Label}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="flex flex-col mt-6 space-y-2 items-center">
        <NavLink to="/register" onClick={onClose} className=" bg-primary hover:bg-transparent text-white hover:text-primary border border-primary font-semibold px-4 py-2 rounded-full flex items-center justify-center min-w-[110px]">
          Register
        </NavLink>
        <NavLink to="/login" onClick={onClose} className="bg-primary hover:bg-transparent text-white hover:text-primary border border-primary font-semibold px-4 py-2 rounded-full flex items-center justify-center min-w-[110px]">
          Login
        </NavLink>
        <NavLink to="/cart" onClick={onClose} className="bg-primary hover:bg-transparent text-white hover:text-primary border border-primary font-semibold px-4 py-2 rounded-full flex items-center justify-center min-w-[110px]">
          Cart - <span className="ml-1">5</span> items
        </NavLink>
      </div>
      <div className="top-full right-0 mt-2 w-full bg-white shadow-lg p-2 rounded">
        <input type="text" className="w-full p-2 border border-gray-300 rounded" placeholder="Search for products..." />
      </div>
    </nav>
  )
}

export default MobileMenu
