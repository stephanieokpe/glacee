
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import newsletter from '../assets/images/newsletter.png'

gsap.registerPlugin(ScrollTrigger)

function Newsletter() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      })

      timeline.from('.newsletter-heading', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      })

      timeline.from('.newsletter-copy', {
        y: 25,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
      }, '-=0.4')

      timeline.from('.newsletter-form', {
        y: 25,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
      }, '-=0.3')

      timeline.from('.newsletter-disclaimer', {
        opacity: 0,
        duration: 0.7,
      }, '-=0.3')

      gsap.fromTo(
        '.newsletter-image',
        { scale: 1.12 },
        {
          scale: 1,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="newsletter"
      className="relative flex min-h-[600px] items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <img
        src={newsletter}
        alt="Glacée skincare campaign"
        className="newsletter-image absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Newsletter content */}
      <div className="relative z-10 mx-auto w-full max-w-[900px] px-6 text-center">

        <h2 className="newsletter-heading font-raleway text-4xl uppercase tracking-wide text-[#D3EFFA] md:text-[56px]">
          Join the Clurb...
        </h2>

        <p className="newsletter-copy mx-auto mt-4 w-full max-w-[650px] font-raleway text-sm leading-6 text-white sm:mt-5 sm:text-base sm:leading-[25px]">
          Sign up for a little inspiration, skincare notes, product updates and
          exclusive first looks at what's new at GLACÉE.
        </p>

        {/* Email signup */}
        <form className="newsletter-form mx-auto mt-10 flex h-[86px] max-w-[760px] items-center rounded-full bg-[#D3EFFA] p-[8px]">

          <input
            type="email"
            placeholder="Enter Your Email Address"
            required
            className="min-w-0 w-full flex-1 rounded-full bg-[#D3EFFA] px-5 py-4 text-sm text-[#133C55] outline-none placeholder:text-[#607985] md:px-8"
          />

          <button
            type="submit"
            className="h-[68px] shrink-0 rounded-full bg-[#133C55] px-6 font-raleway text-sm uppercase text-[#D3EFFA] transition-colors hover:bg-[#A9E8F5] hover:text-[#133C55] md:px-10"
          >
            Sign Me Up
          </button>

        </form>

        {/* Disclaimer */}
        <p className="newsletter-disclaimer mx-auto mt-4 w-full max-w-[600px] font-raleway text-xs leading-5 text-white sm:mt-5 sm:text-sm sm:leading-[22px]">
          By subscribing, you agree to receive occasional emails from GLACÉE.
          <br />
          You can unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}

export default Newsletter


