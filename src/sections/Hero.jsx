
import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

import heroImage from '../assets/images/hero-image.png'
import banner1 from '../assets/images/Banner1.png'
import banner2 from '../assets/images/Banner2.png'

function Hero() {
  const sectionRef = useRef(null)
  const [activeImage, setActiveImage] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const bannerImages = [heroImage, banner1, banner2]

  // Automatically change banner images
  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setActiveImage((current) => (current + 1) % bannerImages.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [isPaused, bannerImages.length])

  // GSAP entrance animations
  useEffect(() => {
    const mm = gsap.matchMedia(sectionRef)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline()

      timeline.fromTo(
        '.hero-image',
        { scale: 1.12 },
        {
          scale: 1,
          duration: 2.4,
          ease: 'power2.out',
        }
      )

      timeline.from(
        '.hero-heading',
        {
          y: 45,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        },
        0.3
      )

      timeline.from(
        '.hero-copy',
        {
          y: 25,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
        },
        0.8
      )

      timeline.from(
        '.hero-actions a',
        {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
        },
        1.2
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex min-h-[600px] items-center overflow-hidden md:min-h-[700px] lg:min-h-[840px]"
    >
      {/* Background image slider */}
      {bannerImages.map((image, index) => (
        <img
          key={image}
          src={image}
          alt="Glacée skincare campaign"
          className={`hero-image absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
            activeImage === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Image overlay */}
      <div className="absolute inset-0 bg-black/15"></div>

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-20 md:px-16">
        <div className="max-w-[850px] text-white">

          <h1 className="hero-heading font-cormorant uppercase text-4xl leading-[1.1] tracking-tight sm:text-5xl md:text-7xl lg:text-8xl">
            A Cooler Kind
            <br />
            Of Skincare.
          </h1>

          <p className="hero-copy mt-5 w-full max-w-[650px] font-raleway text-sm leading-6 sm:text-base md:mt-6 md:leading-relaxed">
            Discover a refreshing approach to everyday skincare.
            Thoughtfully designed essentials that bring hydration
            and moisture into your daily ritual.
          </p>

          {/* CTA buttons */}
          <div className="hero-actions mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 md:mt-8">
            <Link
              to="/products"
              className="w-full justify-center bg-[#A9E8F5] px-24 py-4 text-center text-xs font-medium uppercase tracking-wide text-[#133C55] transition-colors hover:bg-white sm:w-auto"
            >
              Explore Products
            </Link>

            <a
              href="#our-story"
              className="w-full justify-center border border-white bg-[#133C55] px-24 py-4 text-center text-xs font-medium uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-[#133C55] sm:w-auto"
            >
              Discover Glacée
            </a>
          </div>

        </div>
      </div>

      {/* Slider navigation dots */}
      <div className="absolute bottom-8 left-0 z-20 flex w-full justify-center gap-3">
        {bannerImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveImage(index)}
            aria-label={`Show banner ${index + 1}`}
            aria-current={activeImage === index}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              activeImage === index
                ? 'w-8 bg-white'
                : 'w-2.5 bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero

