
import { Link, useLocation } from 'react-router-dom'

import Navbar from '../components/Navbar'
import Footer from '../sections/Footer'

function OrderConfirmation() {
  const location = useLocation()
  const order = location.state?.order

  const formatPrice = (price) =>
    `$${Number(price).toFixed(2)}`

  const getPrice = (price) =>
    Number(String(price).replace(/[^0-9.]/g, ''))

  if (!order) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-[500px] flex-col items-center justify-center bg-[#D3EFFA] px-5 text-center text-[#133C55]">
          <h1 className="font-raleway text-2xl uppercase">
            No order details found
          </h1>
          <p className="mt-4 font-raleway text-sm">
            Please place an order before viewing this page.
          </p>
          <Link
            to="/products"
            className="mt-8 flex h-14 w-full max-w-[260px] items-center justify-center bg-[#133C55] font-raleway text-xs uppercase text-white transition-colors hover:bg-[#A9E8F5] hover:text-[#133C55]"
          >
            Continue Shopping
          </Link>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />

      <main className="bg-[#D3EFFA] px-5 py-16 text-[#133C55] md:px-8 md:py-24 lg:px-16">
        <div className="mx-auto max-w-[900px]">

          {/* Confirmation Header */}
          <section className="mx-auto max-w-[700px] text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#133C55] shadow-lg shadow-[#133C55]/20">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-9 w-9"
              >
                <path d="m5 12 4 4L19 6" />
              </svg>
            </div>

            <h1 className="mt-8 font-raleway text-3xl font-medium uppercase sm:text-4xl md:text-5xl">
              Order Confirmed
            </h1>

            <p className="mx-auto mt-5 max-w-[600px] font-raleway text-sm leading-7 sm:text-base">
              Your order has been successfully placed. We'll send you an
              update when it's on its way. Thank you for choosing GLACÉE.
            </p>
          </section>

          {/* Order Details */}
          <section className="mt-14 flex flex-col justify-between gap-6 border-y border-[#133C55]/30 py-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-raleway text-xs uppercase tracking-wide">
                Order: {order.orderNumber}
              </p>
              <p className="mt-2 font-raleway text-sm text-[#133C55]/60">
                {order.orderDate}
              </p>
            </div>

            <div className="sm:text-right">
              <p className="font-raleway text-xs uppercase tracking-wide">
                Total
              </p>
              <p className="mt-2 font-raleway text-xl">
                {formatPrice(order.total)}
              </p>
            </div>
          </section>

          {/* Products */}
          <section className="mt-12">
            <h2 className="mb-7 font-raleway text-sm uppercase tracking-wide">
              Products
            </h2>

            <div className="space-y-6">
              {order.items.map((item) => (
                <div
                  key={item.slug}
                  className="flex items-center gap-4 sm:gap-6"
                >
                  <div className="h-24 w-24 shrink-0 overflow-hidden bg-white/30 sm:h-28 sm:w-28">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-raleway text-xs uppercase leading-5 sm:text-sm">
                      {item.name}
                    </h3>
                    <p className="mt-2 font-raleway text-[10px] uppercase text-[#133C55]/60 sm:text-xs">
                      {item.slug.includes('glow')
                        ? 'Brightening'
                        : 'Hydrating'}
                    </p>
                    <p className="mt-2 font-raleway text-[10px] uppercase sm:text-xs">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <p className="shrink-0 font-raleway text-xs sm:text-sm">
                    {formatPrice(getPrice(item.price) * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Delivery Details */}
          <section className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12">
            <div className="border-b border-[#133C55]/30 pb-6">
              <h2 className="mb-5 font-raleway text-sm uppercase tracking-wide">
                Shipping Address
              </h2>
              <p className="font-raleway text-sm leading-7 text-[#133C55]/70">
                {order.shippingAddress || 'Address not provided'}
              </p>
            </div>

            <div className="border-b border-[#133C55]/30 pb-6">
              <h2 className="mb-5 font-raleway text-sm uppercase tracking-wide">
                Delivery Information
              </h2>
              <p className="font-raleway text-xs text-[#133C55]/60">
                Estimated Delivery Date:
              </p>
              <p className="mt-2 font-raleway text-sm leading-7">
                {order.estimatedDelivery}
              </p>
            </div>
          </section>

          {/* Continue Shopping */}
          <div className="mt-16 flex justify-center">
            <Link
              to="/products"
              className="flex h-14 w-full max-w-[300px] items-center justify-center bg-[#133C55] font-raleway text-xs uppercase tracking-wider text-white transition-colors hover:bg-[#A9E8F5] hover:text-[#133C55]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default OrderConfirmation

