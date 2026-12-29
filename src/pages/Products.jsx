import Navbar from '../components/Navbar'
import Footer from '../sections/Footer'
import ProductGrid from '../sections/ProductGrid'
import ProductToolbar from '../sections/ProductToolbar'

function Products() {
  return (
    <>
      <Navbar />

      <main className="bg-[#D3EFFA] py-10 text-[#133C55]">

        {/* Collection Introduction */}
        <section className="py-16 px-5 pb-12 pt-12 text-center md:px-8 md:py-24 lg:px-16 lg:py-[100px]">

          <div className="mx-auto max-w-[1312px]">

            <h1 className="font-raleway text-base uppercase sm:text-xl">
              The GLACÉE Collection
            </h1>

            <p className="mx-auto mt-5 max-w-[650px] font-raleway text-sm leading-6 sm:text-base">
              Your everyday essentials, from cleansers, toners, SPF, moisturizers
              and more thoughtfully brought together.
            </p>

          </div>

        </section>

         <ProductToolbar />
      
      <ProductGrid />

      </main>

      <Footer />
    </>
  )
}

export default Products