
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import sunscreen from '../assets/images/sunscreen.png'
import cleanser from '../assets/images/cleanser.png'
import serum from '../assets/images/serum.png'

gsap.registerPlugin(ScrollTrigger)

const products = [
  {
    name: 'daily shield sunscreen',
    slug: 'daily-shield-sunscreen',
    size: '50 ml / 1.69 fl. oz.',
    price: '$45.00',
    image: sunscreen,
  },
  {
    name: 'hydrating cleanser',
    slug: 'hydrating-cleanser',
    size: '150 ml / 5.07 fl. oz.',
    price: '$65.00',
    image: cleanser,
  },
  {
    name: 'veil hydrating serum',
    slug: 'hydro-veil-hydrating-serum',
    size: '30 ml / 1.01 fl. oz.',
    price: '$25.00',
    image: serum,
  },
]

function ProductCard({ product }) {
  return (
    <div className="best-seller-card min-w-0">
      <div className="h-[489px] overflow-hidden bg-[#D3EFFA]">
        <img
          src={product.image}
          alt={product.name}
          className="best-seller-image h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <h3 className="font-raleway text-base uppercase text-[#133C55]">
          {product.name}
        </h3>
      </div>

      <div className="mt-2 flex justify-between font-raleway text-sm text-[#133C55]">
        <p>{product.size}</p>
        <p>{product.price}</p>
      </div>

      <Link
        to={`/products/${product.slug}`}
        className="mt-5 flex h-[50px] w-full items-center justify-center bg-[#133C55] font-raleway text-sm uppercase text-white transition-colors hover:bg-[#91E5F6] hover:text-[#133C55]"
      >
        View More
      </Link>
    </div>
  )
}

function BestSellers() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.best-seller-heading', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      })

      gsap.from('.best-seller-card', {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.best-seller-grid',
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
      id="products"
      className="bg-[#FFFFFF] px-6 py-[100px] md:px-16"
    >
      <h2 className="best-seller-heading mb-8 text-center font-raleway text-lg uppercase text-[#133C55] sm:text-xl md:mb-12">
        GLACÉE best sellers
      </h2>

      <div className="best-seller-grid mx-auto grid max-w-[1312px] grid-cols-1 gap-8 md:grid-cols-3 md:gap-3">
        {products.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </div>
    </section>
  )
}

export default BestSellers


