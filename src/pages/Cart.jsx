
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../sections/Footer'
import { useCart } from '../context/CartContext'

function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartCount,
    cartTotal,
  } = useCart()

  const taxes = cartTotal * (3.45 / 90)
  const estimatedTotal = cartTotal + taxes

  const formatPrice = (price) => `$${price.toFixed(2)}`

  return (
    <>
      <Navbar />

      <main className="bg-[#D3EFFA] px-5 py-16 text-[#133C55] md:px-8 md:py-20 lg:px-16">
        <div className="mx-auto max-w-[1312px]">

          {/* Heading */}
          <div className="mb-12">
            <h1 className="font-raleway text-5xl font-medium sm:text-6xl md:text-7xl">
              CART
              <sup className="ml-2 align-super text-base font-normal sm:text-lg">
                [{cartCount}]
              </sup>
            </h1>

            <p className="mt-5 font-raleway text-xs uppercase tracking-wider">
              PRODUCT
            </p>
          </div>

          {cartItems.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-raleway text-lg">Your cart is empty.</p>
              <Link
                to="/products"
                className="mt-6 inline-flex bg-[#133C55] px-10 py-4 font-raleway text-xs uppercase text-white transition-colors hover:bg-[#91E5F6] hover:text-[#133C55]"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-[2fr_1fr] lg:gap-16">

              {/* Cart Items */}
              <div>
                {cartItems.map((item) => {
                  const itemPrice = Number(
                    String(item.price).replace(/[^0-9.]/g, '')
                  )

                  return (
                    <div
                      key={item.slug}
                      className="grid grid-cols-[100px_minmax(0,1fr)] gap-4 border-b border-[#133C55]/30 py-7 first:pt-0 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-7"
                    >
                      {/* Product Image */}
                      <div className="aspect-square overflow-hidden bg-white/30">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex min-w-0 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="mb-2 font-raleway text-[10px] uppercase tracking-wide sm:text-xs">
                                TYPE: HYDRATING
                              </p>

                              <h2 className="font-raleway text-sm sm:text-lg">
                                {item.name}
                              </h2>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(item.slug)}
                              className="shrink-0 font-raleway text-[10px] uppercase underline underline-offset-4 sm:text-xs"
                            >
                              Remove
                            </button>
                          </div>
                        </div>

                        <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
                          <div className="font-raleway text-[10px] uppercase leading-6 sm:text-xs">
                            <p>SIZE: {item.size}</p>
                            <p>QUANTITY: {item.quantity}</p>
                          </div>

                          <div className="flex flex-wrap items-center justify-end gap-4 sm:gap-7">
                            {/* Quantity Stepper */}
                            <div className="flex h-9 items-center gap-4 rounded-full bg-[#133C55] px-4 text-sm text-white">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.slug,
                                    item.quantity - 1
                                  )
                                }
                                aria-label="Decrease quantity"
                              >
                                −
                              </button>

                              <span>{item.quantity}</span>

                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.slug,
                                    item.quantity + 1
                                  )
                                }
                                aria-label="Increase quantity"
                              >
                                +
                              </button>
                            </div>

                            <p className="font-raleway text-lg sm:text-2xl">
                              {formatPrice(itemPrice * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Order Summary */}
              <aside className="h-fit border border-[#133C55]/30 p-6 sm:p-8">
                <h2 className="font-raleway text-lg uppercase">
                  Your Order
                </h2>

                <div className="my-6 border-t border-[#133C55]/40" />

                <div className="space-y-5 font-raleway text-xs sm:text-sm">
                  <div className="flex justify-between gap-4">
                    <span>Subtotal ({cartCount} items)</span>
                    <span>{formatPrice(cartTotal)}</span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span>Shipping</span>
                    <span className="text-right">
                      Calculated at checkout
                    </span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span>Taxes</span>
                    <span>{formatPrice(taxes)}</span>
                  </div>
                </div>

                <div className="my-7 border-t border-[#133C55]/40" />

                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-raleway text-sm uppercase sm:text-base">
                    Estimated Total
                  </h3>

                  <p className="font-raleway text-2xl sm:text-3xl">
                    {formatPrice(estimatedTotal)}
                  </p>
                </div>

                <Link
                  to="/checkout"
                  className="mt-8 flex h-14 w-full items-center justify-center bg-[#133C55] font-raleway text-xs uppercase text-white transition-colors hover:bg-[#91E5F6] hover:text-[#133C55]"
                >
                  Checkout Now
                </Link>

                <Link
                  to="/products"
                  className="mt-6 block text-center font-raleway text-xs uppercase underline underline-offset-4"
                >
                  Continue Shopping
                </Link>
              </aside>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}

export default Cart
