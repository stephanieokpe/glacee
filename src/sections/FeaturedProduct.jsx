
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import featuredSerum from '../assets/images/featured-serum.png'

gsap.registerPlugin(ScrollTrigger)

function FeaturedProduct() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.featured-image',
        { scale: 1.12 },
        {
          scale: 1,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      )

      gsap.from('.featured-content', {
        x: 65,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[600px] items-center overflow-hidden"
    >
      {/* Background image */}
      <img
        src={featuredSerum}
        alt="Glacée skincare campaign"
        className="featured-image absolute inset-0 h-full w-full object-cover"
      />

      {/* Image overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Text content aligned to the right */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1312px] justify-end px-6 md:px-16">
        <div className="featured-content w-full max-w-[600px] text-right text-white">

          <h2 className="font-raleway text-3xl uppercase leading-tight sm:text-4xl md:text-5xl">
            Let Hydration Sink In
          </h2>

          <p className="mt-5 font-raleway text-sm leading-6 sm:text-base sm:leading-[30px] md:mt-7">
            Meet Hydro Veil Serum, your daily essential for
            replenishing moisture and keeping skin feeling soft,
            smooth and refreshed. Lightweight hydration, made
            part of your everyday ritual.
          </p>

          <a
            href="#products"
            className="ml-auto mt-10 flex h-[50px] w-full max-w-[250px] items-center justify-center bg-[#133C55] font-raleway text-sm uppercase text-white transition-colors hover:bg-[#A9E8F5] hover:text-[#133C55]"
          >
            Explore Product
          </a>

        </div>
      </div>
    </section>
  )
}

export default FeaturedProduct


