
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import Navbar from '../components/Navbar'
import Footer from '../sections/Footer'
import { useCart } from '../context/CartContext'

function Checkout() {
  const { cartItems, cartCount, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()

  const [delivery, setDelivery] = useState('standard')
  const [payment, setPayment] = useState('card')
  const [coupon, setCoupon] = useState('')
  const [couponMessage, setCouponMessage] = useState('')
  const [agreed, setAgreed] = useState(false)

  const shipping = delivery === 'standard' ? 3.45 : 15
  const taxes = 3.45
  const total = cartTotal + shipping + taxes

  const formatPrice = (price) => `$${price.toFixed(2)}`

  const getPrice = (price) =>
    Number(String(price).replace(/[^0-9.]/g, ''))

  const handleCoupon = () => {
    setCouponMessage(
      coupon.trim()
        ? 'This coupon is not available yet.'
        : 'Please enter a coupon code.'
    )
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!agreed) return

    const formData = new FormData(event.currentTarget)

    const order = {
      items: cartItems,
      total,
      orderNumber: '#GLA-123456',
      orderDate: 'December 20, 2026',
      shippingAddress: [
        formData.get('address'),
        formData.get('city'),
        formData.get('country'),
        formData.get('postalCode'),
      ]
        .filter(Boolean)
        .join(', '),
      estimatedDelivery:
        delivery === 'standard'
          ? 'December 25 – December 27, 2026'
          : 'December 30 – December 31, 2026',
    }

    clearCart()

    navigate('/order-confirmation', {
      state: { order },
    })
  }

  return (
    <>
      <Navbar />

      <main className="bg-[#D3EFFA] px-5 py-14 text-[#133C55] md:px-8 md:py-20 lg:px-16">
        <div className="mx-auto max-w-[1312px]">

          <h1 className="mb-12 font-raleway text-4xl font-medium uppercase sm:text-5xl md:text-6xl">
            Checkout
          </h1>

          {cartItems.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-raleway text-lg">
                Your cart is empty.
              </p>
              <Link
                to="/products"
                className="mt-6 inline-flex bg-[#133C55] px-8 py-4 font-raleway text-xs uppercase text-white"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[2fr_1fr] lg:gap-16">

              {/* Checkout Form */}
              <form onSubmit={handleSubmit}>

                {/* Checkout Steps */}
                <div className="mb-12 flex flex-wrap items-center gap-3 border-b border-[#133C55]/30 pb-5 font-raleway text-[10px] uppercase tracking-wide sm:gap-5 sm:text-xs">
                  <span className="font-semibold">01 Information</span>
                  <span className="text-[#133C55]/40">&gt;</span>
                  <span>02 Delivery</span>
                  <span className="text-[#133C55]/40">&gt;</span>
                  <span>03 Payment</span>
                </div>

                {/* Personal Information */}
                <section className="mb-12">
                  <h2 className="mb-7 font-raleway text-lg uppercase">
                    Personal Information
                  </h2>

                  <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      required
                      className="checkout-input"
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      required
                      className="checkout-input"
                    />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      required
                      className="checkout-input"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      required
                      className="checkout-input"
                    />
                  </div>
                </section>

                {/* Shipping Information */}
                <section className="mb-12">
                  <h2 className="mb-7 font-raleway text-lg uppercase">
                    Shipping Information
                  </h2>

                  <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
                    <input
                      type="text"
                      name="country"
                      placeholder="Country / Region"
                      required
                      className="checkout-input"
                    />
                    <input
                      type="text"
                      name="city"
                      placeholder="City"
                      required
                      className="checkout-input"
                    />
                    <input
                      type="text"
                      name="address"
                      placeholder="Address"
                      required
                      className="checkout-input"
                    />
                    <input
                      type="text"
                      name="postalCode"
                      placeholder="Zip / Postal Code"
                      required
                      className="checkout-input"
                    />
                  </div>
                </section>

                {/* Delivery */}
                <section className="mb-12">
                  <h2 className="mb-6 font-raleway text-lg uppercase">
                    Delivery
                  </h2>

                  <div className="border-y border-[#133C55]/30">
                    <label className="flex cursor-pointer items-center justify-between gap-4 border-b border-[#133C55]/30 py-5">
                      <div className="flex items-center gap-4">
                        <input
                          type="radio"
                          name="delivery"
                          value="standard"
                          checked={delivery === 'standard'}
                          onChange={(e) => setDelivery(e.target.value)}
                          className="accent-[#133C55]"
                        />
                        <div>
                          <p className="font-raleway text-sm">
                            Standard Delivery
                          </p>
                          <p className="mt-1 font-raleway text-xs text-[#133C55]/60">
                            5–7 days
                          </p>
                        </div>
                      </div>
                      <span className="font-raleway text-sm">
                        $3.45
                      </span>
                    </label>

                    <label className="flex cursor-pointer items-center justify-between gap-4 py-5">
                      <div className="flex items-center gap-4">
                        <input
                          type="radio"
                          name="delivery"
                          value="express"
                          checked={delivery === 'express'}
                          onChange={(e) => setDelivery(e.target.value)}
                          className="accent-[#133C55]"
                        />
                        <div>
                          <p className="font-raleway text-sm">
                            Express Delivery
                          </p>
                          <p className="mt-1 font-raleway text-xs text-[#133C55]/60">
                            1–2 days
                          </p>
                        </div>
                      </div>
                      <span className="font-raleway text-sm">
                        $15.00
                      </span>
                    </label>
                  </div>
                </section>

                {/* Payment */}
                <section className="mb-10">
                  <h2 className="mb-6 font-raleway text-lg uppercase">
                    Payment
                  </h2>

                  <div className="space-y-5">
                    <label className="flex cursor-pointer items-center gap-3 font-raleway text-sm">
                      <input
                        type="radio"
                        name="payment"
                        value="card"
                        checked={payment === 'card'}
                        onChange={(e) => setPayment(e.target.value)}
                        className="accent-[#133C55]"
                      />
                      Credit Card
                    </label>

                    {payment === 'card' && (
                      <div className="grid grid-cols-1 gap-x-8 gap-y-7 pb-5 sm:grid-cols-2">
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="Card Number"
                          required
                          className="checkout-input sm:col-span-2"
                        />
                        <input
                          type="text"
                          placeholder="Cardholder Name"
                          required
                          className="checkout-input sm:col-span-2"
                        />
                        <input
                          type="text"
                          placeholder="Expiry Date (MM/YY)"
                          required
                          className="checkout-input"
                        />
                        <input
                          type="password"
                          inputMode="numeric"
                          placeholder="CVV"
                          required
                          className="checkout-input"
                        />
                      </div>
                    )}

                    <label className="flex cursor-pointer items-center gap-3 border-t border-[#133C55]/30 pt-5 font-raleway text-sm">
                      <input
                        type="radio"
                        name="payment"
                        value="bank"
                        checked={payment === 'bank'}
                        onChange={(e) => setPayment(e.target.value)}
                        className="accent-[#133C55]"
                      />
                      Bank Transfer
                    </label>
                  </div>
                </section>

                {/* Agreement */}
                <label className="mb-8 flex cursor-pointer items-center gap-3 font-raleway text-xs">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="h-4 w-4 accent-[#133C55]"
                  />
                  <span>
                    I agree to{' '}
                    <span className="underline underline-offset-2">
                      data processing
                    </span>
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={!agreed}
                  className="h-14 w-full bg-[#133C55] font-raleway text-xs uppercase tracking-wider text-white transition-colors hover:bg-[#A9E8F5] hover:text-[#133C55] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Complete Order
                </button>
              </form>

              {/* Order Summary */}
              <aside className="h-fit border border-[#133C55]/30 p-6 sm:p-8">
                <h2 className="font-raleway text-lg uppercase">
                  Order Summary
                </h2>

                <div className="my-6 border-t border-[#133C55]/40" />

                {/* Cart Products */}
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div
                      key={item.slug}
                      className="flex items-center gap-4"
                    >
                      <div className="h-20 w-20 shrink-0 overflow-hidden bg-white/30">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="font-raleway text-xs uppercase leading-5">
                          {item.name}
                        </h3>
                        <p className="mt-1 font-raleway text-[10px] uppercase text-[#133C55]/60">
                          {item.slug.includes('glow')
                            ? 'Brightening'
                            : 'Hydrating'}
                        </p>
                        <p className="mt-1 font-raleway text-[10px] uppercase">
                          Qty: {item.quantity}
                        </p>
                      </div>

                      <p className="shrink-0 font-raleway text-sm">
                        {formatPrice(getPrice(item.price) * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="my-7 border-t border-[#133C55]/40" />

                {/* Coupon */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={coupon}
                    onChange={(e) => {
                      setCoupon(e.target.value)
                      setCouponMessage('')
                    }}
                    placeholder="Coupon code"
                    className="min-w-0 flex-1 border border-[#133C55]/40 bg-transparent px-3 py-3 font-raleway text-xs outline-none placeholder:text-[#133C55]/50"
                  />

                  <button
                    type="button"
                    onClick={handleCoupon}
                    className="border border-[#133C55] px-5 font-raleway text-[10px] uppercase transition-colors hover:bg-[#133C55] hover:text-white"
                  >
                    Apply
                  </button>
                </div>

                {couponMessage && (
                  <p className="mt-2 font-raleway text-[10px]">
                    {couponMessage}
                  </p>
                )}

                <div className="my-7 border-t border-[#133C55]/40" />

                {/* Totals */}
                <div className="space-y-5 font-raleway text-xs sm:text-sm">
                  <div className="flex justify-between gap-3">
                    <span>Subtotal ({cartCount} items)</span>
                    <span>{formatPrice(cartTotal)}</span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span>Shipping</span>
                    <span>{formatPrice(shipping)}</span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span>Taxes</span>
                    <span>{formatPrice(taxes)}</span>
                  </div>
                </div>

                <div className="my-7 border-t border-[#133C55]/40" />

                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-raleway text-base uppercase">
                    Total
                  </h3>
                  <p className="font-raleway text-2xl sm:text-3xl">
                    {formatPrice(total)}
                  </p>
                </div>
              </aside>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}

export default Checkout

