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


// src/components/ProductCard.jsx
import { motion } from 'framer-motion'
import { FaShoppingCart, FaEye } from 'react-icons/fa'

const WHATSAPP_NUMBER = '919876543210' // <-- replace with client number in full intl format (no +, spaces, or dashes)

const ProductCard = ({ product, index }) => {
  const handleWhatsApp = () => {
    const message = `Hello, I am interested in "${product.name}" (Price: ₹${product.price}). Please share more details about availability and wholesale pricing.`
    const encodedMessage = encodeURIComponent(message)
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}` // official click-to-chat format [web:31][web:39]
    window.open(url, '_blank')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden group"
    >
      <div className="relative overflow-hidden h-64">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          {/* View button (you can later connect this to a modal if needed) */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="bg-white text-primary-600 p-3 rounded-full shadow-lg"
            type="button"
            aria-label="View product"
          >
            <FaEye size={20} />
          </motion.button>

          {/* WhatsApp cart button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="bg-primary-600 text-white p-3 rounded-full shadow-lg"
            type="button"
            aria-label="Chat on WhatsApp about this product"
            onClick={handleWhatsApp}
          >
            <FaShoppingCart size={20} />
          </motion.button>
        </div>

        {product.badge && (
          <div className="absolute top-4 right-4 bg-secondary-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {product.badge}
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-primary-600">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-gray-400 line-through ml-2">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          {/* Main Add to Cart → WhatsApp */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={handleWhatsApp}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductCard
