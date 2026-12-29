
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import image3 from '../assets/images/image-3.png'
import image6 from '../assets/images/image-6.png'
import image5 from '../assets/images/image-5.png'

gsap.registerPlugin(ScrollTrigger)

const articles = [
  {
    category: 'SKINCARE BASICS     |     5 MINs READ',
    title: 'The Importance of Skin Hydration',
    description: 'Hydration is one of the foundations of healthy-looking skin. discover why maintaining your skins moisture balance matters, how everyday habits can affect hydration and the simple ways to keep your skin feeling soft, comfortable and refreshed.',
    image: image6,
  },
  {
    category: 'DAILY RITUALS    |     4 MINs READ',
    title: 'Building a Routine that works',
    description: 'A good skincare routine doesnt have to be complicated. from cleansing to moisturising, explore the essential steps that help you care for your skin, understand the purpose of each product and build a routine that fits naturally into your everyday life.',
    image: image3,
  },
  {
    category: 'SKINCARE EXPLAINED    |     3 MINs READ',
    title: 'Serum, moisturiser or both?',
    description: 'They may seem similar, but serums and moisturisers each have a role to play in your skincare routine. learn what makes them different, how they work together and why combining the right essentials can help keep your skin feeling hydrated, soft and nourished.',
    image: image5,
  },
]

function Journal() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.journal-heading', {
        y: 35,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      })

      gsap.from('.journal-card', {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.journal-grid',
          start: 'top 80%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="journal"
      className="bg-[#D3EFFA] px-6 py-[100px] md:px-16"
    >
      {/* Section heading */}
      <div className="journal-heading text-center text-[#133C55]">
        <h2 className="font-raleway text-xl uppercase">
          The Glacée Journal
        </h2>

        <p className="mx-auto mt-6 max-w-[800px] font-raleway text-base leading-[30px] capitalize">
          the more you understand your skin, the better you can care for it.
          explore skincare notes, everyday rituals and thoughtful guides to help you make the most of your routine.
        </p>
      </div>

      {/* Journal articles */}
      <div className="journal-grid mx-auto mt-[65px] grid max-w-[1310px] grid-cols-1 gap-8 md:grid-cols-3 md:gap-5">
        {articles.map((article) => (
          <article
            key={article.category}
            className="journal-card border border-[#133c55] p-2"
          >
            <div className="h-[590px] overflow-hidden">
              <img
                src={article.image}
                alt={article.title}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <p className="mt-6 font-raleway text-xs uppercase tracking-wider text-[#5D686E]">
              {article.category}
            </p>

            <h3 className="mt-3 font-raleway text-xl uppercase text-[#133C55]">
              {article.title}
            </h3>

            <p className="mt-3 font-raleway text-sm leading-[24px] text-[#133C55]">
              {article.description}
            </p>

            <a
              href="#"
              className="mt-4 inline-block font-raleway text-sm uppercase text-[#133C55] underline underline-offset-4"
            >
              Read More
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Journal

