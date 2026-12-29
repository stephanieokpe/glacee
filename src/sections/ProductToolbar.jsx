function ProductToolbar() {
  return (
    <section className="bg-[#D3EFFA] px-5 md:px-8 lg:px-16">
      <div className="mx-auto flex max-w-[1312px] items-center justify-between border-y border-[#133C55] py-5">

        <p className="font-raleway text-sm text-[#133C55]">
          6 Products
        </p>

        <div className="flex items-center gap-6 sm:gap-10">

          <button
            type="button"
            className="flex items-center gap-2 font-raleway text-sm text-[#133C55]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 7h16M7 12h10m-7 5h4" />
            </svg>
            Filter
          </button>

          <div className="flex items-center gap-2 font-raleway text-sm text-[#133C55]">
            <label htmlFor="product-sort">Sort:</label>
            <select
              id="product-sort"
              defaultValue="recommended"
              className="bg-transparent outline-none"
            >
              <option value="recommended">Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name</option>
            </select>
          </div>

        </div>
      </div>
    </section>
  )
}

export default ProductToolbar
