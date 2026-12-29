
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

import Navbar from '../components/Navbar'
import Footer from '../sections/Footer'
import { products } from '../sections/ProductGrid'

function ProductItem() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const product = products.find((item) => item.slug === slug)

  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [activeTab, setActiveTab] = useState('description')

  if (!product) {
    return (
      <>
        <Navbar />
        <main className="min-h-[400px] bg-[#D3EFFA] px-5 py-32 text-center text-[#133C55]">
          <h1 className="font-raleway text-2xl uppercase">
            Product Not Found
          </h1>
          <Link to="/products" className="mt-6 inline-block underline">
            Return to Collection
          </Link>
        </main>
        <Footer />
      </>
    )
  }

  const recommendations = [
    {
      product: products.find((item) => item.slug === 'daily-shield-sunscreen'),
      price: '$45.00',
    },
    {
      product: products.find((item) => item.slug === 'dew-essence'),
      price: '$55.00',
    },
    {
      product: products.find((item) => item.slug === 'hydro-veil-serum'),
      price: '$25.00',
    },
  ].filter((item) => item.product)

  const tabs = {
    description: product.details,
    howToUse: product.howToUse,
    returnPolicy: [
      'We want you to enjoy your GLACÉE experience.',
      'For hygiene and safety reasons, skincare products must be unopened and unused to qualify for a return.',
      'Please contact our customer care team for assistance with return requests and product concerns.',
    ],
  }

  const tabLabels = [
    { id: 'description', label: 'Description' },
    { id: 'howToUse', label: 'How to Use' },
    { id: 'returnPolicy', label: 'Return Policy' },
  ]

  const handleAddToCart = () => {
    addToCart(product, quantity)
    navigate('/cart')
  }

  const handleBuyNow = () => {
    addToCart(product, quantity)
    navigate('/checkout')
  }

  return (
    <>
      <Navbar />

      <main className="bg-[#D3EFFA] text-[#133C55]">

        {/* Breadcrumb */}
        <div className="mx-auto max-w-[1312px] px-5 pt-8 md:px-8 lg:px-16">
          <p className="font-raleway text-[11px] uppercase tracking-wide">
            <Link to="/">Home</Link>
            {' / '}
            <Link to="/products">Shop</Link>
            {' / '}
            {product.name}
          </p>
        </div>

        {/* Product Section */}
        <section className="mx-auto grid max-w-[1312px] grid-cols-1 gap-10 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-2 lg:gap-16 lg:px-16">

          {/* Left: Product Gallery */}
          <div>
            <div className="aspect-[4/5] w-full overflow-hidden border border-[#133C55]/30 bg-[#CDE7F2]">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Thumbnails */}
            <div className="mt-4 grid grid-cols-4 gap-3">
              {[0, 1, 2, 3].map((imageIndex) => (
                <button
                  key={imageIndex}
                  type="button"
                  onClick={() => setActiveImage(imageIndex)}
                  className={`aspect-square overflow-hidden border-2 bg-[#CDE7F2] transition-colors ${
                    activeImage === imageIndex
                      ? 'border-[#133C55]'
                      : 'border-transparent'
                  }`}
                >
                  <img
                    src={product.image}
                    alt={`${product.name} view ${imageIndex + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Information */}
          <div className="flex flex-col">

            {/* Title and Tag */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="font-raleway text-2xl font-medium uppercase leading-tight sm:text-3xl">
                {product.name}
              </h1>

              <span className="border border-[#133C55] px-3 py-2 font-raleway text-[9px] uppercase tracking-wider">
                Best Seller
              </span>
            </div>

            {/* Short Description */}
            <p className="mt-5 max-w-[500px] font-raleway text-sm leading-7">
              {product.description}
            </p>

            {/* Size and Rating */}
            <div className="mt-6 flex flex-wrap items-center gap-4 font-raleway text-xs uppercase tracking-wide">
              <span>Size: {product.size.split(' / ')[0]}</span>

              <span className="h-5 w-px bg-[#133C55]/40" />

              <div className="flex items-center gap-2">
                <span className="tracking-widest text-[#133C55]">★★★★★</span>
                <span>4.5</span>
              </div>
            </div>

            {/* Price */}
            <p className="mt-7 font-raleway text-xl font-medium">
              {product.price}
            </p>

            {/* Quantity */}
            <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-3 font-raleway text-xs uppercase tracking-wide">
                  Quantity
                </p>

                <div className="flex h-[45px] w-[125px] items-center justify-between rounded-full bg-[#133C55] px-4 text-white">
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((current) => Math.max(1, current - 1))
                    }
                    className="text-lg"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span className="font-raleway text-sm">{quantity}</span>

                  <button
                    type="button"
                    onClick={() => setQuantity((current) => current + 1)}
                    className="text-lg"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <p className="font-raleway text-[10px] uppercase tracking-wide text-gray-500">
                Current Stock: 15
              </p>
            </div>

            {/* Purchase Buttons */}
            <button
              type="button"
              onClick={handleBuyNow}
              className="mt-7 h-[52px] w-full bg-[#133C55] font-raleway text-xs uppercase tracking-wider text-white transition-colors hover:bg-[#A9E8F5] hover:text-[#133C55]"
            >
              Buy Now
            </button>

            <button
              type="button"
              onClick={handleAddToCart}
              className="mt-3 h-[52px] w-full border border-[#133C55] font-raleway text-xs uppercase tracking-wider transition-colors hover:bg-[#133C55] hover:text-white"
            >
              Add to Cart
            </button>

            {/* Product Tabs */}
            <div className="mt-12">
              <div className="flex flex-wrap gap-6 border-b border-[#133C55]/30 sm:gap-8">
                {tabLabels.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-3 font-raleway text-[10px] uppercase tracking-wide transition-colors ${
                      activeTab === tab.id
                        ? 'border-b-2 border-[#133C55] font-semibold'
                        : 'text-[#133C55]/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 space-y-4">
                {tabs[activeTab].map((paragraph, index) => (
                  <p
                    key={index}
                    className="font-raleway text-xs leading-7 text-[#133C55]/80"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recommendations */}
        <section className="mx-auto max-w-[1312px] px-5 pb-20 pt-10 md:px-8 lg:px-16">

          <div className="mb-10 flex flex-wrap items-center justify-between gap-5 border-t border-[#133C55]/30 pt-8">
            <h2 className="font-raleway text-lg uppercase sm:text-xl">
              You May Also Like
            </h2>

            <Link
              to="/products"
              className="flex h-[45px] items-center justify-center bg-[#133C55] px-6 font-raleway text-[10px] uppercase tracking-wide text-white transition-colors hover:bg-[#A9E8F5] hover:text-[#133C55]"
            >
              View All Products
            </Link>
          </div>

          {/* Recommendation Cards */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {recommendations.map(({ product: recommended, price }) => (
              <div
                key={recommended.slug}
                className="min-w-0 border border-[#133C55]/30 p-4"
              >
                <Link
                  to={`/products/${recommended.slug}`}
                  className="block aspect-[4/5] overflow-hidden bg-[#CDE7F2]"
                >
                  <img
                    src={recommended.image}
                    alt={recommended.name}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>

                <div className="mt-4">
                  <h3 className="font-raleway text-sm uppercase">
                    {recommended.name}
                  </h3>

                  <p className="mt-2 font-raleway text-[11px] uppercase tracking-wide text-gray-500">
                    {recommended.size.split(' / ')[0]}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <p className="font-raleway text-sm font-medium">
                      {price}
                    </p>

                    <Link
                      to={`/products/${recommended.slug}`}
                      className="font-raleway text-[10px] uppercase text-[#59a5db] underline underline-offset-2 hover:text-[#133C55]"
                    >
                      View More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default ProductItem



