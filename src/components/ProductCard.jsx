// import { motion } from 'framer-motion'
// import { FaShoppingCart, FaEye } from 'react-icons/fa'

// const ProductCard = ({ product, index }) => {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 50 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5, delay: index * 0.1 }}
//       whileHover={{ y: -10 }}
//       className="bg-white rounded-xl shadow-lg overflow-hidden group"
//     >
//       <div className="relative overflow-hidden h-64">
//         <motion.img
//           whileHover={{ scale: 1.1 }}
//           transition={{ duration: 0.3 }}
//           src={product.image}
//           alt={product.name}
//           className="w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
//           <motion.button
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.9 }}
//             className="bg-white text-primary-600 p-3 rounded-full shadow-lg"
//           >
//             <FaEye size={20} />
//           </motion.button>
//           <motion.button
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.9 }}
//             className="bg-primary-600 text-white p-3 rounded-full shadow-lg"
//           >
//             <FaShoppingCart size={20} />
//           </motion.button>
//         </div>
//         {product.badge && (
//           <div className="absolute top-4 right-4 bg-secondary-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
//             {product.badge}
//           </div>
//         )}
//       </div>
      
//       <div className="p-6">
//         <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
//         <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
        
//         <div className="flex items-center justify-between">
//           <div>
//             <span className="text-2xl font-bold text-primary-600">₹{product.price}</span>
//             {product.originalPrice && (
//               <span className="text-gray-400 line-through ml-2">₹{product.originalPrice}</span>
//             )}
//           </div>
//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
//           >
//             Add to Cart
//           </motion.button>
//         </div>
//       </div>
//     </motion.div>
//   )
// }

// export default ProductCard

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// src/components/ProductCard.jsx
// import { motion } from 'framer-motion'
// import { FaShoppingCart, FaEye } from 'react-icons/fa'

// const WHATSAPP_NUMBER = '919876543210' // <-- replace with client number in full intl format (no +, spaces, or dashes)

// const ProductCard = ({ product, index }) => {
//   const handleWhatsApp = () => {
//     const message = `Hello, I am interested in "${product.name}" (Price: ₹${product.price}). Please share more details about availability and wholesale pricing.`
//     const encodedMessage = encodeURIComponent(message)
//     const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}` // official click-to-chat format [web:31][web:39]
//     window.open(url, '_blank')
//   }

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 50 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5, delay: index * 0.1 }}
//       whileHover={{ y: -10 }}
//       className="bg-white rounded-xl shadow-lg overflow-hidden group"
//     >
//       <div className="relative overflow-hidden h-64">
//         <motion.img
//           whileHover={{ scale: 1.1 }}
//           transition={{ duration: 0.3 }}
//           src={product.image}
//           alt={product.name}
//           className="w-full h-full object-cover"
//         />

//         {/* Hover overlay */}
//         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
//           {/* View button (you can later connect this to a modal if needed) */}
//           <motion.button
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.9 }}
//             className="bg-white text-primary-600 p-3 rounded-full shadow-lg"
//             type="button"
//             aria-label="View product"
//           >
//             <FaEye size={20} />
//           </motion.button>

//           {/* WhatsApp cart button */}
//           <motion.button
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.9 }}
//             className="bg-primary-600 text-white p-3 rounded-full shadow-lg"
//             type="button"
//             aria-label="Chat on WhatsApp about this product"
//             onClick={handleWhatsApp}
//           >
//             <FaShoppingCart size={20} />
//           </motion.button>
//         </div>

//         {product.badge && (
//           <div className="absolute top-4 right-4 bg-secondary-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
//             {product.badge}
//           </div>
//         )}
//       </div>

//       <div className="p-6">
//         <h3 className="text-xl font-bold text-gray-800 mb-4">{product.name}</h3>
//         {/* <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p> */}

//         <div className="flex items-center justify-between">
//           <div>
//             <span className="text-xl font-bold text-primary-600">₹{product.price}</span>
//             {product.originalPrice && (
//               <span className="ml-2">
//                 {/* ₹{product.originalPrice} */}
//               </span>
//             )}
//           </div>

//           {/* Main Add to Cart → WhatsApp */}
//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             type="button"
//             onClick={handleWhatsApp}
//             className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
//           >
//             Buy Now
//           </motion.button>
//         </div>
//       </div>
//     </motion.div>
//   )
// }

// export default ProductCard





// src/components/ProductCard.jsx
import { motion } from 'framer-motion'
import { FaShoppingCart, FaEye } from 'react-icons/fa'

const WHATSAPP_NUMBER = '919876543210' // <-- replace with client number (no +, spaces)

const ProductCard = ({ product, index }) => {
  if (!product) return null

  const handleWhatsApp = () => {
    const message = `Hello, I am interested in "${product.name}" (Price: ₹${product.price}). Please share availability and wholesale pricing.`
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="bg-white rounded-lg shadow-sm hover:shadow-md overflow-hidden group flex flex-col h-full"
    >
      {/* Image */}
      <div className="relative overflow-hidden h-32 sm:h-44 lg:h-56">
        <motion.img
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.25 }}
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* Hover overlay (desktop only) */}
        <div className="hidden md:flex absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center gap-3">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-primary-600 p-2.5 rounded-full shadow"
            type="button"
            aria-label="View product"
          >
            <FaEye size={18} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary-600 text-white p-2.5 rounded-full shadow"
            type="button"
            aria-label="Chat on WhatsApp"
            onClick={handleWhatsApp}
          >
            <FaShoppingCart size={18} />
          </motion.button>
        </div>

        {product.badge && (
          <div className="absolute top-2 right-2 bg-secondary-500 text-white px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold">
            {product.badge}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4 flex flex-col flex-grow">
        <h3 className="text-sm sm:text-base font-semibold text-gray-800 line-clamp-1">
          {product.name}
        </h3>

        <p className="mt-1 text-xs sm:text-sm text-gray-600 line-clamp-2 flex-grow">
          {product.description}
        </p>

        {/* Price + button stacked (small & clean) */}
        <div className="mt-3 space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-base sm:text-lg font-bold text-primary-600">
              ₹{product.price}
            </span>
            {product.originalPrice && (
              <span className="text-[11px] sm:text-xs text-gray-400 line-through">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="button"
            onClick={handleWhatsApp}
            className="w-full rounded-md bg-primary-600 text-white text-xs sm:text-sm font-semibold py-2 hover:bg-primary-700 transition-colors"
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductCard
