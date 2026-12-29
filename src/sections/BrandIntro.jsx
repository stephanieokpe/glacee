
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function BrandIntro() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.brand-intro-content', {
        y: 35,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="our-story"
      className="bg-[#D3EFFA] px-5 py-16 text-center text-[#133C55] md:px-8 md:py-20 lg:px-16 lg:py-[105px]"
    >
      <div className="mx-auto max-w-[1312px]">

        <p className="brand-intro-content font-raleway text-base uppercase md:text-xl">
          Who We Are
        </p>

        <h2 className="brand-intro-content mt-5 font-raleway text-xl uppercase leading-tight sm:text-2xl md:mt-[16px] md:text-[30px]">
          A Fresh Perspective on Skincare.
        </h2>

        <p className="brand-intro-content mx-auto mt-5 max-w-[1013px] font-raleway text-sm leading-7 sm:text-base md:mt-[25px] md:text-xl md:leading-[30px]">
          At GLACÉE, we believe skincare should feel as refreshing
          as it looks. Our approach centres on everyday hydration,
          thoughtful essentials and the simple pleasure of caring
          for your skin.
        </p>

        <a
          href="#"
          className="brand-intro-content mx-auto mt-10 flex h-[50px] w-full max-w-[250px] items-center justify-center bg-[#133C55] font-raleway text-sm uppercase text-[#D3EFFA] transition-colors hover:bg-[#91E5F6] hover:text-[#133C55]"
        >
          Discover Our Story
        </a>

      </div>
    </section>
  )
}

export default BrandIntro

