
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import footerLogo from '../assets/images/Footer-Logo.png'

gsap.registerPlugin(ScrollTrigger)

function Footer() {
  const footerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.footer-brand, .footer-navigation', {
        y: 35,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%',
          once: true,
        },
      })

      gsap.from('.footer-bottom', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'bottom bottom',
          once: true,
        },
      })
    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="min-h-[455px] bg-[#133C55] px-5 py-16 text-[#D3EFFA] md:px-8 md:py-20 lg:px-16"
    >
      <div className="mx-auto grid max-w-[1312px] grid-cols-1 gap-12 pt-0 lg:grid-cols-[1fr_608px] lg:gap-8 lg:pt-[27px]">

        {/* Brand and contact */}
        <div className="footer-brand">
          <div className="relative w-fit">
            <img
              src={footerLogo}
              alt="Glacée — A cooler kind of care"
              className="h-auto w-[180px] object-contain sm:w-[219px]"
            />
          </div>

          {/* Social icons */}
          <div className="mt-8 flex items-center gap-6 sm:mt-[45px] sm:gap-9">

            {/* Instagram */}
            <a href="#" aria-label="Instagram" className="transition-colors hover:text-[#91E5F6]">
              <svg viewBox="0 0 36 36" className="h-7 w-7 sm:h-9 sm:w-9" fill="none" stroke="currentColor" strokeWidth="3">
                <rect x="3" y="3" width="30" height="30" rx="8" />
                <circle cx="18" cy="18" r="7" />
                <circle cx="27" cy="9" r="1.5" fill="currentColor" stroke="none" />
              </svg>
            </a>

            {/* TikTok */}
            <a href="#" aria-label="TikTok" className="transition-colors hover:text-[#91E5F6]">
              <svg viewBox="0 0 36 36" className="h-7 w-7 sm:h-9 sm:w-9" fill="currentColor">
                <path d="M21 3h6c.3 4.2 2.5 6.5 6 7v6c-2.3 0-4.4-.7-6-2v10.5A9.5 9.5 0 1 1 17.5 15v6a3.5 3.5 0 1 0 3.5 3.5V3Z" />
              </svg>
            </a>

            {/* Facebook */}
            <a href="#" aria-label="Facebook" className="transition-colors hover:text-[#91E5F6]">
              <svg viewBox="0 0 36 36" className="h-7 w-7 sm:h-9 sm:w-9" fill="currentColor">
                <circle cx="18" cy="18" r="16" />
                <path fill="#133C55" d="M20.5 29V19h3.4l.5-4h-3.9v-2.5c0-1.2.4-2 2-2h2V7c-.4-.1-1.7-.2-3.2-.2-3.2 0-5.4 2-5.4 5.6V15h-3.6v4h3.6v10h4.6Z" />
              </svg>
            </a>

            {/* YouTube */}
            <a href="#" aria-label="YouTube" className="transition-colors hover:text-[#91E5F6]">
              <svg viewBox="0 0 40 36" className="h-7 w-8 sm:h-9 sm:w-10" fill="none" stroke="currentColor" strokeWidth="3">
                <rect x="2" y="5" width="36" height="26" rx="7" />
                <path d="m16 12 11 6-11 6V12Z" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>

          {/* Contact details */}
          <p className="mt-8 font-raleway text-[10px] leading-6 sm:mt-[43px] sm:text-[11px]">
            EMAIL: hello@glacee.com&nbsp; | &nbsp;PHONE: +2341 234 567 890
          </p>
        </div>

        {/* Footer navigation */}
        <div className="footer-navigation grid grid-cols-2 gap-8 font-raleway text-[12px] leading-9 sm:grid-cols-3 sm:gap-6 md:gap-10 lg:gap-[50px]">

          {/* Shop */}
          <div>
            <p>SHOP</p>
            <Link to="/products" className="block hover:text-[#91E5F6]">Serums</Link>
            <Link to="/products" className="block hover:text-[#91E5F6]">Moisturisers</Link>
            <Link to="/products" className="block hover:text-[#91E5F6]">Sun protection</Link>
          </div>

          {/* About */}
          <div>
            <p>ABOUT</p>
            <Link to="/#our-story" className="block hover:text-[#91E5F6]">Our story</Link>
            <Link to="/#journal" className="block hover:text-[#91E5F6]">The GLACÉE Journal</Link>
            <Link to="/#newsletter" className="block hover:text-[#91E5F6]">Contact us</Link>
          </div>

          {/* Customer Care */}
          <div>
            <p>CUSTOMER CARE</p>
            <a href="#" className="block hover:text-[#91E5F6]">FAQs</a>
            <a href="#" className="block hover:text-[#91E5F6]">Returns & refunds</a>
            <Link to="/cart" className="block hover:text-[#91E5F6]">Track your order</Link>
          </div>

        </div>
      </div>

      {/* Divider and copyright */}
      <div className="footer-bottom mx-auto mt-12 max-w-[1312px] border-t border-[#D3EFFA] pt-6 lg:mt-[55px]">
        <div className="flex flex-col justify-between gap-4 font-raleway text-[10px] uppercase sm:flex-row sm:text-[11px]">
          <p>© 2026 GLACÉE. ALL RIGHTS RESERVED.</p>

          <p>
            <a href="#" className="hover:text-[#91E5F6]">PRIVACY POLICY</a>
            &nbsp;·&nbsp;
            <a href="#" className="hover:text-[#91E5F6]">TERMS & CONDITIONS</a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer



