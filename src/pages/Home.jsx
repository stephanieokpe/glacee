import Navbar from '../components/Navbar'
import Hero from '../sections/Hero'
import BrandIntro from '../sections/BrandIntro'
import BestSellers from '../sections/BestSellers'
import FeaturedProduct from '../sections/FeaturedProduct'
import Journal from '../sections/Journal'
import Newsletter from '../sections/Newsletter'
import Footer from '../sections/Footer'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <BrandIntro />
      <BestSellers />
      <FeaturedProduct />
      <Journal />
      <Newsletter />
      <Footer />
    </>
  )
}

export default Home