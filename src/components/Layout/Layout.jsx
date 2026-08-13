import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

const Layout = ({ onToggleMobileMenu }) => {
  return (
    <>
      <Navbar onToggleMobileMenu={onToggleMobileMenu} />
      <main className="min-h-[calc(100vh-160px)]">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
