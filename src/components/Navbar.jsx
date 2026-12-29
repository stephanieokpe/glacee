
import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'
import glacee from '../assets/images/glacee.png'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const { cartCount } = useCart()

  const closeMenu = () => setMenuOpen(false)

  // Scroll to the correct section after navigating
  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.substring(1)

      const timer = setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth',
        })
      }, 100)

      return () => clearTimeout(timer)
    }
  }, [location])

  return (
    <nav className="relative z-50 w-full bg-[#133C55] text-white">

      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:px-12">

        {/* Mobile logo */}
        <Link to="/" onClick={closeMenu} className="md:hidden">
          <img
            src={glacee}
            alt="Glacée"
            className="h-auto w-[90px] object-contain"
          />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 font-raleway text-[12px] uppercase tracking-wide md:flex">

          <Link to="/" className="transition-colors hover:text-[#A9E8F5]">
            Home
          </Link>

          <Link to="/#our-story" className="transition-colors hover:text-[#A9E8F5]">
            Our Story
          </Link>

          <Link to="/products" className="transition-colors hover:text-[#A9E8F5]">
            Shop
          </Link>

          <Link to="#footer" className="transition-colors hover:text-[#A9E8F5]">
            Contact Us
          </Link>

        </div>

        {/* Desktop logo */}
        <Link to="/" className="absolute left-1/2 hidden -translate-x-1/2 md:block">
          <img
            src={glacee}
            alt="Glacée"
            className="h-auto w-[90px] object-contain"
          />
        </Link>

        {/* Desktop actions */}
        <div className="hidden items-center gap-5 md:flex">

          <Link
            to="/cart"
            className="relative flex items-center gap-2 font-raleway text-[12px] uppercase transition-colors hover:text-[#A9E8F5]"
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
            >
              <path
                d="M3 3H5L7.2 14.2C7.4 15.2 8.3 16 9.3 16H18C19 16 19.8 15.3 20 14.3L21 8H6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="20" r="1" fill="currentColor" />
              <circle cx="18" cy="20" r="1" fill="currentColor" />
            </svg>

            Cart

            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#A9E8F5] px-1 text-[10px] font-semibold text-[#133C55]">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            to="/#newsletter"
            className="bg-[#A9E8F5] px-5 py-2 font-raleway text-[12px] uppercase text-[#133C55] transition-colors hover:bg-white"
          >
            Sign Up/Login
          </Link>

        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-3 md:hidden">

          <Link
            to="/cart"
            onClick={closeMenu}
            className="relative flex items-center justify-center"
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-6 w-6"
            >
              <path
                d="M3 3H5L7.2 14.2C7.4 15.2 8.3 16 9.3 16H18C19 16 19.8 15.3 20 14.3L21 8H6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="20" r="1" fill="currentColor" />
              <circle cx="18" cy="20" r="1" fill="currentColor" />
            </svg>

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A9E8F5] px-1 text-[9px] font-semibold text-[#133C55]">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
                <path
                  d="M3 7H21M3 12H21M3 17H21"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>

        </div>

      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="absolute left-0 top-full w-full border-t border-white/20 bg-[#133C55] px-5 py-8 font-raleway md:hidden">

          <div className="flex flex-col gap-6 text-sm uppercase tracking-wide">

            <Link to="/" onClick={closeMenu}>Home</Link>

            <Link to="/#our-story" onClick={closeMenu}>Our Story</Link>

            <Link to="/products" onClick={closeMenu}>Shop</Link>

            <Link to="/#newsletter" onClick={closeMenu}>Contact Us</Link>

            <Link
              to="/#newsletter"
              onClick={closeMenu}
              className="mt-2 w-fit bg-[#A9E8F5] px-6 py-3 text-[#133C55]"
            >
              Sign Up/Login
            </Link>

          </div>
        </div>
      )}

    </nav>
  )
}

export default Navbar


