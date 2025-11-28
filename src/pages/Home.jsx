// // import { motion } from 'framer-motion'
// // import { Link } from 'react-router-dom'
// // import Hero from '../components/Hero'
// // import ProductCard from '../components/ProductCard'
// // import { products } from '../data/products'
// // import { FaCheckCircle, FaTruck, FaHeadset, FaTag } from 'react-icons/fa'

// // const Home = () => {
// //   const featuredProducts = products.slice(0, 4)

// //   const features = [
// //     {
// //       icon: FaCheckCircle,
// //       title: 'Quality Products',
// //       description: 'Premium quality products sourced from trusted manufacturers',
// //     },
// //     {
// //       icon: FaTruck,
// //       title: 'Fast Delivery',
// //       description: 'Quick and reliable delivery across India',
// //     },
// //     {
// //       icon: FaHeadset,
// //       title: '24/7 Support',
// //       description: 'Round-the-clock customer support for your queries',
// //     },
// //     {
// //       icon: FaTag,
// //       title: 'Best Prices',
// //       description: 'Competitive wholesale and retail pricing',
// //     },
// //   ]

// //   return (
// //     <div className="pt-20">
// //       <Hero />

// //       {/* Features Section */}
// //       <section className="py-16 bg-gray-50">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <motion.div
// //             initial={{ opacity: 0, y: 20 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //             className="text-center mb-12"
// //           >
// //             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
// //               Why Choose Us?
// //             </h2>
// //             <p className="text-gray-600 max-w-2xl mx-auto">
// //               We provide the best shopping experience with quality products and excellent service
// //             </p>
// //           </motion.div>

// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
// //             {features.map((feature, index) => (
// //               <motion.div
// //                 key={feature.title}
// //                 initial={{ opacity: 0, y: 30 }}
// //                 whileInView={{ opacity: 1, y: 0 }}
// //                 viewport={{ once: true }}
// //                 transition={{ delay: index * 0.1 }}
// //                 whileHover={{ y: -10 }}
// //                 className="bg-white p-6 rounded-xl shadow-lg text-center"
// //               >
// //                 <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
// //                   <feature.icon size={28} />
// //                 </div>
// //                 <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
// //                 <p className="text-gray-600">{feature.description}</p>
// //               </motion.div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Featured Products */}
// //       <section className="py-16">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <motion.div
// //             initial={{ opacity: 0, y: 20 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //             className="text-center mb-12"
// //           >
// //             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
// //               Featured Products
// //             </h2>
// //             <p className="text-gray-600 max-w-2xl mx-auto">
// //               Discover our top-selling products loved by customers
// //             </p>
// //           </motion.div>

// //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
// //             {featuredProducts.map((product, index) => (
// //               <ProductCard key={product.id} product={product} index={index} />
// //             ))}
// //           </div>

// //           <div className="text-center">
// //             <Link to="/products">
// //               <motion.button
// //                 whileHover={{ scale: 1.05 }}
// //                 whileTap={{ scale: 0.95 }}
// //                 className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
// //               >
// //                 View All Products
// //               </motion.button>
// //             </Link>
// //           </div>
// //         </div>
// //       </section>

// //       {/* CTA Section */}
// //       <section className="bg-gradient-to-r from-primary-600 to-primary-800 py-16 text-white">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
// //           <motion.div
// //             initial={{ opacity: 0, scale: 0.9 }}
// //             whileInView={{ opacity: 1, scale: 1 }}
// //             viewport={{ once: true }}
// //           >
// //             <h2 className="text-3xl md:text-4xl font-bold mb-4">
// //               Ready to Start Shopping?
// //             </h2>
// //             <p className="text-xl text-primary-100 mb-8">
// //               Contact us today for wholesale inquiries and bulk orders
// //             </p>
// //             <Link to="/contact">
// //               <motion.button
// //                 whileHover={{ scale: 1.05 }}
// //                 whileTap={{ scale: 0.95 }}
// //                 className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-xl"
// //               >
// //                 Get in Touch
// //               </motion.button>
// //             </Link>
// //           </motion.div>
// //         </div>
// //       </section>
// //     </div>
// //   )
// // }

// // export default Home


// // src/pages/Home.jsx
// import { motion } from 'framer-motion'
// import { Link } from 'react-router-dom'
// import Hero from '../components/Hero'
// import ProductCard from '../components/ProductCard'
// import { products } from '../data/products'
// import { FaCheckCircle, FaTruck, FaHeadset, FaTag } from 'react-icons/fa'

// const Home = () => {
//   const featuredProducts = products.slice(0, 4)

//   const features = [
//     {
//       icon: FaCheckCircle,
//       title: 'Quality Products',
//       description: 'Premium quality products sourced from trusted manufacturers',
//     },
//     {
//       icon: FaTruck,
//       title: 'Fast Delivery',
//       description: 'Quick and reliable delivery across India',
//     },
//     {
//       icon: FaHeadset,
//       title: '24/7 Support',
//       description: 'Round-the-clock customer support for your queries',
//     },
//     {
//       icon: FaTag,
//       title: 'Best Prices',
//       description: 'Competitive wholesale and retail pricing',
//     },
//   ]

//   return (
//     <div className="pt-20">
//       <Hero />

//       {/* Features Section */}
//       <section className="py-16 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-center mb-12"
//           >
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
//               Why Choose Us?
//             </h2>
//             <p className="text-gray-600 max-w-2xl mx-auto">
//               We provide the best shopping experience with quality products and excellent service
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {features.map((feature, index) => (
//               <motion.div
//                 key={feature.title}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.1 }}
//                 whileHover={{ y: -10 }}
//                 className="bg-white p-6 rounded-xl shadow-lg text-center"
//               >
//                 <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
//                   <feature.icon size={28} />
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
//                 <p className="text-gray-600">{feature.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Featured Products */}
//       <section className="py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-center mb-12"
//           >
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
//               Featured Products
//             </h2>
//             <p className="text-gray-600 max-w-2xl mx-auto">
//               Discover our top-selling products loved by customers
//             </p>
//           </motion.div>

//           {/* Changed grid-cols-1 to grid-cols-2 for mobile */}
//           <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-8">
//             {featuredProducts.map((product, index) => (
//               <ProductCard key={product.id} product={product} index={index} />
//             ))}
//           </div>

//           <div className="text-center">
//             <Link to="/products">
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
//               >
//                 View All Products
//               </motion.button>
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="bg-gradient-to-r from-primary-600 to-primary-800 py-16 text-white">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true }}
//           >
//             <h2 className="text-3xl md:text-4xl font-bold mb-4">
//               Ready to Start Shopping?
//             </h2>
//             <p className="text-xl text-primary-100 mb-8">
//               Contact us today for wholesale inquiries and bulk orders
//             </p>
//             <Link to="/contact">
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-xl"
//               >
//                 Get in Touch
//               </motion.button>
//             </Link>
//           </motion.div>
//         </div>
//       </section>
//     </div>
//   )
// }

// export default Home


// src/pages/Home.jsx
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import { FaCheckCircle, FaTruck, FaHeadset, FaTag } from 'react-icons/fa'

const Home = () => {
  // Safety check for products data
  const featuredProducts = products?.slice(0, 4) || []

  const features = [
    {
      icon: FaCheckCircle,
      title: 'Quality Products',
      description: 'Premium quality products sourced from trusted manufacturers',
    },
    {
      icon: FaTruck,
      title: 'Fast Delivery',
      description: 'Quick and reliable delivery across India',
    },
    {
      icon: FaHeadset,
      title: '24/7 Support',
      description: 'Round-the-clock customer support for your queries',
    },
    {
      icon: FaTag,
      title: 'Best Prices',
      description: 'Competitive wholesale and retail pricing',
    },
  ]

  return (
    <div className="pt-20">
      <Hero />

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Us?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We provide the best shopping experience with quality products and excellent service
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-6 rounded-xl shadow-lg text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our top-selling products loved by customers
            </p>
          </motion.div>

          {featuredProducts.length > 0 ? (
            <>
              {/* 2 columns on mobile, 4 on desktop */}
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-8">
                {featuredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>

              <div className="text-center">
                <Link to="/products">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
                  >
                    View All Products
                  </motion.button>
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Loading products...</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Shopping?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Contact us today for wholesale inquiries and bulk orders
            </p>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-xl"
              >
                Get in Touch
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
