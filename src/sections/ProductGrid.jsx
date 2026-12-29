import { Link } from 'react-router-dom'

import cleanser from '../assets/images/Rectangle 71.png'
import dewEssence from '../assets/images/Rectangle 72.png'
import hydroSerum from '../assets/images/Rectangle 73.png'
import cloudCream from '../assets/images/Rectangle 74.png'
import sunscreen from '../assets/images/Rectangle 76.png'
import glowSerum from '../assets/images/Rectangle 77.png'

export const products = [
  {
    slug: 'hydrating-cleanser',
    name: 'Hydrating Cleanser',
    description: 'Gently cleanses while keeping skin soft and refreshed.',
    size: '150 ML / 5.07 FL. OZ.',
    price: '$65.00',
    image: cleanser,
    details: [
      'A gentle daily cleanser that lifts away dirt, excess oil and impurities without leaving your skin feeling stripped or dry. Its refreshing formula helps maintain your skin’s moisture balance, leaving your complexion feeling soft, smooth and comfortably clean.',
      'Designed to make cleansing feel like a refreshing part of your everyday ritual, it helps prepare your skin for the rest of your skincare routine.',
      'Suitable for daily use, morning and night, this is the perfect first step towards skin that feels refreshed, hydrated and cared for.',
    ],
    howToUse: [
      'Apply a small amount to damp skin.',
      'Gently massage over your face using circular motions, avoiding the eye area.',
      'Rinse thoroughly with lukewarm water and follow with your favourite GLACÉE skincare essentials.',
    ],
  },
  {
    slug: 'dew-essence',
    name: 'Dew Essence',
    description: 'A refreshing boost of hydration for soft, balanced skin.',
    size: '150 ML / 5.07 FL. OZ.',
    price: '$55.00',
    image: dewEssence,
    details: [
      'Give your skin a refreshing layer of hydration with Dew Essence. This lightweight skincare essential helps replenish moisture and leaves your complexion feeling soft, fresh and balanced.',
      'Its refreshing formula makes it an easy addition to your daily routine, helping prepare your skin for serums and moisturisers.',
      'A simple hydration step for skin that feels comfortable, refreshed and beautifully cared for.',
    ],
    howToUse: [
      'After cleansing, dispense a small amount onto your palms or a cotton pad.',
      'Gently press or sweep across your face and neck, avoiding the eye area.',
      'Allow it to absorb before applying your serum and moisturiser.',
    ],
  },
  {
    slug: 'hydro-veil-serum',
    name: 'Hydro Veil Hydrating Serum',
    description: 'Lightweight hydration for smooth, supple and refreshed skin.',
    size: '30 ML / 1.01 FL. OZ.',
    price: '$15.00',
    image: hydroSerum,
    details: [
      'A lightweight hydrating serum designed to give your skin a refreshing moisture boost. Hydro Veil helps leave your complexion feeling smooth, soft and supple without a heavy finish.',
      'Its light texture layers easily with the rest of your skincare essentials, making it a simple addition to both morning and evening routines.',
      'For skin that feels refreshed, comfortable and ready for the day ahead.',
    ],
    howToUse: [
      'Apply 2–3 drops to freshly cleansed skin.',
      'Gently press the serum into your face and neck until absorbed.',
      'Follow with your favourite GLACÉE moisturiser. Use morning and evening.',
    ],
  },
  {
    slug: 'cloud-moisture-cream',
    name: 'Cloud Moisture Cream',
    description: 'Daily moisture for soft, nourished and comfortable skin.',
    size: '50 ML / 1.69 FL. OZ.',
    price: '$35.00',
    image: cloudCream,
    details: [
      'Wrap your skin in everyday moisture with Cloud Moisture Cream. This nourishing moisturiser helps keep skin feeling soft, smooth and comfortable throughout the day.',
      'Its creamy texture makes it a comforting final step in your skincare routine, helping lock in moisture after applying your favourite serums.',
      'Designed for everyday use, it brings a little extra comfort to your daily skincare ritual.',
    ],
    howToUse: [
      'Take a small amount of cream onto your fingertips.',
      'Gently massage over your face and neck using upward motions.',
      'Use morning and evening as the final step of your skincare routine.',
    ],
  },
  {
    slug: 'daily-shield-sunscreen',
    name: 'Daily Shield Sunscreen',
    description: 'Everyday sun protection with a comfortable, moisturised finish.',
    size: '50 ML / 1.69 FL. OZ.',
    price: '$25.00',
    image: sunscreen,
    details: [
      'Make sun protection part of your everyday routine with Daily Shield Sunscreen. Designed for daily wear, it helps protect your skin from harmful UV exposure while leaving it feeling comfortable.',
      'Its lightweight feel makes it easy to wear as the final step in your morning skincare routine and before applying makeup.',
      'An everyday essential for keeping sun protection simple and consistent.',
    ],
    howToUse: [
      'Apply generously to your face and neck as the final step of your morning skincare routine.',
      'Apply before sun exposure and allow it to settle before applying makeup.',
      'Reapply at least every two hours, and after swimming, sweating or towel drying.',
    ],
  },
  {
    slug: 'lumiere-glow-serum',
    name: 'Lumière Glow Serum',
    description: 'A brightening serum for a smoother, more radiant-looking complexion.',
    size: '30 ML / 1.01 FL. OZ.',
    price: '$15.00',
    image: glowSerum,
    details: [
      'Bring a little radiance into your routine with Lumière Glow Serum. This lightweight serum is designed to support a smoother, more radiant-looking complexion.',
      'Its easy-to-layer texture fits seamlessly into your daily skincare ritual, making it a lovely addition to your morning or evening routine.',
      'A simple skincare essential for a fresh, healthy-looking glow.',
    ],
    howToUse: [
      'Apply 2–3 drops to clean, dry skin.',
      'Gently spread over your face and neck, avoiding the eye area.',
      'Allow to absorb before applying moisturiser. Use sunscreen during the day.',
    ],
  },
]

function ProductCard({ product }) {
  return (
    <div className="min-w-0 px-2 text-[#133C55]">
      {/* Product image */}
      <div className="aspect-[7/8] w-full overflow-hidden bg-[#CDE7F2]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Product information */}
      <div className="mt-4">
        <h3 className="font-raleway text-sm font-medium uppercase sm:text-base">
          {product.name}
        </h3>

        <p className="mt-2 font-raleway text-sm leading-5">
          {product.description}
        </p>

        <p className="mt-2 font-raleway text-[12px] uppercase tracking-wide">
          {product.size}
        </p>

        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="font-raleway text-sm font-medium sm:text-base">
            {product.price}
          </p>

        </div>

        <Link
  to={`/products/${product.slug}`}
  className="mt-5 flex h-[50px] w-full items-center justify-center bg-[#133C55] font-raleway text-sm uppercase text-white transition-colors hover:bg-[#91E5F6] hover:text-[#133C55]"
>
  View More
</Link>
      </div>
    </div>
  )
}

function ProductGrid() {
  return (
    <section className="mb-[80px] bg-[#D3EFFA] px-5 pb-20 pt-12 md:px-8 md:pb-24 md:pt-16 lg:px-16">
      <div className="mx-auto grid max-w-[1312px] grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-x-20 lg:gap-y-20">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  )
}

export default ProductGrid


