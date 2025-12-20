// // import { useState } from 'react'
// // import { motion } from 'framer-motion'
// // import ProductCard from '../components/ProductCard'
// // import { products } from '../data/products'

// // const Products = () => {
// //   const [selectedCategory, setSelectedCategory] = useState('All')

// //   const categories = ['All', ...new Set(products.map((p) => p.category))]

// //   const filteredProducts =
// //     selectedCategory === 'All'
// //       ? products
// //       : products.filter((p) => p.category === selectedCategory)

// //   return (
// //     <div className="pt-20 min-h-screen bg-gray-50">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
// //         <motion.div
// //           initial={{ opacity: 0, y: 20 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           className="text-center mb-12"
// //         >
// //           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
// //             Our Products
// //           </h1>
// //           <p className="text-xl text-gray-600 max-w-3xl mx-auto">
// //             Browse our extensive collection of quality products at wholesale and retail prices
// //           </p>
// //         </motion.div>

// //         {/* Category Filter */}
// //         <motion.div
// //           initial={{ opacity: 0, y: 20 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ delay: 0.2 }}
// //           className="flex flex-wrap justify-center gap-4 mb-12"
// //         >
// //           {categories.map((category) => (
// //             <motion.button
// //               key={category}
// //               whileHover={{ scale: 1.05 }}
// //               whileTap={{ scale: 0.95 }}
// //               onClick={() => setSelectedCategory(category)}
// //               className={`px-6 py-3 rounded-lg font-semibold transition-all ${
// //                 selectedCategory === category
// //                   ? 'bg-primary-600 text-white shadow-lg'
// //                   : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
// //               }`}
// //             >
// //               {category}
// //             </motion.button>
// //           ))}
// //         </motion.div>

// //         {/* Products Grid */}
// //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
// //           {filteredProducts.map((product, index) => (
// //             <ProductCard key={product.id} product={product} index={index} />
// //           ))}
// //         </div>

// //         {filteredProducts.length === 0 && (
// //           <div className="text-center py-16">
// //             <p className="text-xl text-gray-600">No products found in this category.</p>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   )
// // }

// // export default Products
// // *******************************************************************************************
// // src/pages/Products.jsx
// import { useState } from 'react'
// import { motion } from 'framer-motion'
// import ProductCard from '../components/ProductCard'
// import { products } from '../data/products'

// const Products = () => {
//   const [selectedCategory, setSelectedCategory] = useState('All')

//   const categories = ['All', ...new Set(products.map((p) => p.category))]

//   const filteredProducts =
//     selectedCategory === 'All'
//       ? products
//       : products.filter((p) => p.category === selectedCategory)

//   return (
//     <div className="pt-20 min-h-screen bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-12"
//         >
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             Our Products
//           </h1>
//           {/* <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//             Browse our extensive collection of quality products at wholesale and retail prices
//           </p> */}
//         </motion.div>

//         {/* Category Filter */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//           className="flex flex-wrap justify-center gap-4 mb-12"
//         >
//           {categories.map((category) => (
//             <motion.button
//               key={category}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => setSelectedCategory(category)}
//               className={`px-6 py-3 rounded-lg font-semibold transition-all ${
//                 selectedCategory === category
//                   ? 'bg-primary-600 text-white shadow-lg'
//                   : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
//               }`}
//             >
//               {category}
//             </motion.button>
//           ))}
//         </motion.div>

//         {/* Products Grid - 2 columns on mobile, responsive gaps */}
//         <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
//           {filteredProducts.map((product, index) => (
//             <ProductCard key={product.id} product={product} index={index} />
//           ))}
//         </div>

//         {filteredProducts.length === 0 && (
//           <div className="text-center py-16">
//             <p className="text-xl text-gray-600">No products found in this category.</p>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default Products


// src/pages/Products.jsx
import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryFromUrl = searchParams.get('category') || 'All'
  const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl)

  const categories = ['All', ...new Set(products.map((p) => p.category))]

  // Update selected category when URL changes
  useEffect(() => {
    const urlCategory = searchParams.get('category') || 'All'
    setSelectedCategory(urlCategory)
    // Smooth scroll to top when category changes
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [searchParams])

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((p) => p.category === selectedCategory)

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    if (category === 'All') {
      setSearchParams({})
    } else {
      setSearchParams({ category })
    }
  }

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Products
          </h1>
          {/* <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Browse our extensive collection of quality products at wholesale and retail prices
          </p> */}
        </motion.div>

        {/* Category Filter
        // <motion.div
        //   initial={{ opacity: 0, y: 20 }}
        //   animate={{ opacity: 1, y: 0 }}
        //   transition={{ delay: 0.2 }}
        //   className="flex flex-wrap justify-center gap-4 mb-12"
        // >
        //   {categories.map((category) => (
        //     <motion.button
        //       key={category}
        //       whileHover={{ scale: 1.05 }}
        //       whileTap={{ scale: 0.95 }}
        //       onClick={() => handleCategoryChange(category)}
        //       className={`px-6 py-3 rounded-lg font-semibold transition-all ${
        //         selectedCategory === category
        //           ? 'bg-primary-600 text-white shadow-lg'
        //           : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
        //       }`}
        //     >
        //       {category}
        //     </motion.button>
        //   ))}
        // </motion.div> */}

        {/* Products Grid - 2 columns on mobile */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Products
