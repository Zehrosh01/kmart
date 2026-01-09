// // import { useState, useEffect } from 'react'
// // import { Link, useLocation } from 'react-router-dom'
// // import { motion, AnimatePresence } from 'framer-motion'
// // import { HiMenu, HiX } from 'react-icons/hi'

// // const Navbar = () => {
// //   const [isOpen, setIsOpen] = useState(false)
// //   const [scrolled, setScrolled] = useState(false)
// //   const location = useLocation()

// //   useEffect(() => {
// //     const handleScroll = () => {
// //       setScrolled(window.scrollY > 20)
// //     }
// //     window.addEventListener('scroll', handleScroll)
// //     return () => window.removeEventListener('scroll', handleScroll)
// //   }, [])

// //   useEffect(() => {
// //     setIsOpen(false)
// //   }, [location])

// //   const navLinks = [
// //     { name: 'Home', path: '/' },
// //     { name: 'Products', path: '/products' },
// //     { name: 'Menu', path: '/menu' },
// //     { name: 'Contact', path: '/contact' },
// //   ]

// //   return (
// //     <motion.nav
// //       initial={{ y: -100 }}
// //       animate={{ y: 0 }}
// //       className={`fixed w-full top-0 z-50 transition-all duration-300 ${
// //         scrolled ? 'bg-primary-100 shadow-lg' : 'bg-white/95 backdrop-blur-sm'
// //       }`}
// //     >
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <div className="flex justify-between items-center h-20">
// //           {/* Logo */}
// //           <Link to="/">
// //             <motion.div
// //               whileHover={{ scale: 1.05 }}
// //               className="flex items-center"
// //             >
// //               <h1 className="text-2xl md:text-3xl font-bold text-gray-700">
// //                 Khatija Mart
// //               </h1>
// //             </motion.div>
// //           </Link>

// //           {/* Desktop Navigation */}
// //           <div className="hidden md:flex items-center space-x-8">
// //             {navLinks.map((link) => (
// //               <Link key={link.name} to={link.path}>
// //                 <motion.span
// //                   whileHover={{ scale: 1.1 }}
// //                   className={`text-gray-700 hover:text-primary-600 font-medium transition-colors ${
// //                     location.pathname === link.path ? 'text-primary-600' : ''
// //                   }`}
// //                 >
// //                   {link.name}
// //                 </motion.span>
// //               </Link>
// //             ))}
// //           </div>

// //           {/* Mobile Menu Button */}
// //           <div className="md:hidden">
// //             <button
// //               onClick={() => setIsOpen(!isOpen)}
// //               className="text-gray-700 hover:text-primary-600 focus:outline-none"
// //             >
// //               {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
// //             </button>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Mobile Menu */}
// //       <AnimatePresence>
// //         {isOpen && (
// //           <motion.div
// //             initial={{ opacity: 0, height: 0 }}
// //             animate={{ opacity: 1, height: 'auto' }}
// //             exit={{ opacity: 0, height: 0 }}
// //             className="md:hidden bg-white border-t"
// //           >
// //             <div className="px-4 pt-2 pb-4 space-y-2">
// //               {navLinks.map((link, index) => (
// //                 <motion.div
// //                   key={link.name}
// //                   initial={{ opacity: 0, x: -20 }}
// //                   animate={{ opacity: 1, x: 0 }}
// //                   transition={{ delay: index * 0.1 }}
// //                 >
// //                   <Link
// //                     to={link.path}
// //                     className={`block py-3 px-4 rounded-lg hover:bg-primary-50 transition-colors ${
// //                       location.pathname === link.path
// //                         ? 'bg-primary-50 text-primary-600'
// //                         : 'text-gray-700'
// //                     }`}
// //                   >
// //                     {link.name}
// //                   </Link>
// //                 </motion.div>
// //               ))}
// //             </div>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>
// //     </motion.nav>
// //   )
// // }

// // export default Navbar

// // ***************************************************************************

// // src/components/Navbar.jsx
// import { useState, useEffect, useRef } from 'react'
// import { Link, useLocation, useNavigate } from 'react-router-dom'
// import { motion, AnimatePresence } from 'framer-motion'
// import { HiMenu, HiX, HiChevronDown } from 'react-icons/hi'

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false)
//   const [scrolled, setScrolled] = useState(false)
//   const [showDropdown, setShowDropdown] = useState(false)
//   const [showMobileDropdown, setShowMobileDropdown] = useState(false)
//   const location = useLocation()
//   const navigate = useNavigate()
//   const dropdownRef = useRef(null)

//   // Product categories for dropdown
//   const productCategories = [
//     { name: 'All Products', path: '/products' },
//     { name: 'Water Bottles', path: '/products?category=Water Bottles' },
//     { name: 'Umbrellas', path: '/products?category=Umbrellas' },
//     { name: 'Home Accessories', path: '/products?category=Home Accessories' },
//     { name: 'Kitchen Items', path: '/products?category=Kitchen Items' },
//     { name: 'Electronics', path: '/products?category=Electronics' },
//     { name: 'Personal Care', path: '/products?category=Personal Care' },
//   ]

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 20)
//     }
//     window.addEventListener('scroll', handleScroll)
//     return () => window.removeEventListener('scroll', handleScroll)
//   }, [])

//   useEffect(() => {
//     setIsOpen(false)
//     setShowDropdown(false)
//   }, [location])

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setShowDropdown(false)
//       }
//     }
//     document.addEventListener('mousedown', handleClickOutside)
//     return () => document.removeEventListener('mousedown', handleClickOutside)
//   }, [])

//   const navLinks = [
//     { name: 'Home', path: '/' },
//     { name: 'Products', path: '/products', hasDropdown: true },
//     { name: 'Menu', path: '/menu' },
//     { name: 'Contact', path: '/contact' },
//   ]

//   return (
//     <>
//       <motion.nav
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         className={`fixed w-full top-0 z-50 transition-all duration-300 ${
//           scrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-20">
//             {/* Logo */}
//             <Link to="/">
//               <motion.div
//                 whileHover={{ scale: 1.05 }}
//                 className="flex items-center"
//               >
//                 <h1 className="text-2xl md:text-3xl font-bold text">
//                   Khatija Mart
//                 </h1>
//               </motion.div>
//             </Link>

//             {/* Desktop Navigation */}
//             <div className="hidden md:flex items-center space-x-8">
//               {navLinks.map((link) => (
//                 <div key={link.name} className="relative" ref={link.hasDropdown ? dropdownRef : null}>
//                   {link.hasDropdown ? (
//                     <>
//                       <motion.button
//                         whileHover={{ scale: 1.05 }}
//                         onClick={() => setShowDropdown(!showDropdown)}
//                         className={`flex items-center gap-1 text-gray-700 hover:text-primary-600 font-medium transition-colors ${
//                           location.pathname === link.path ? 'text-primary-600' : ''
//                         }`}
//                       >
//                         {link.name}
//                         <HiChevronDown
//                           className={`transition-transform duration-200 ${
//                             showDropdown ? 'rotate-180' : ''
//                           }`}
//                         />
//                       </motion.button>

//                       {/* Dropdown Menu */}
//                       <AnimatePresence>
//                         {showDropdown && (
//                           <motion.div
//                             initial={{ opacity: 0, y: -10 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             exit={{ opacity: 0, y: -10 }}
//                             transition={{ duration: 0.2 }}
//                             className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2"
//                           >
//                             {productCategories.map((category) => (
//                               <Link
//                                 key={category.name}
//                                 to={category.path}
//                                 className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
//                                 onClick={() => setShowDropdown(false)}
//                               >
//                                 {category.name}
//                               </Link>
//                             ))}
//                           </motion.div>
//                         )}
//                       </AnimatePresence>
//                     </>
//                   ) : (
//                     <Link to={link.path}>
//                       <motion.span
//                         whileHover={{ scale: 1.1 }}
//                         className={`text-gray-700 hover:text-primary-600 font-medium transition-colors ${
//                           location.pathname === link.path ? 'text-primary-600' : ''
//                         }`}
//                       >
//                         {link.name}
//                       </motion.span>
//                     </Link>
//                   )}
//                 </div>
//               ))}
//             </div>

//             {/* Mobile Menu Button */}
//             <div className="md:hidden">
//               <button
//                 onClick={() => setIsOpen(!isOpen)}
//                 className="text-gray-700 hover:text-primary-600 focus:outline-none"
//                 aria-label="Toggle menu"
//               >
//                 {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
//               </button>
//             </div>
//           </div>
//         </div>
//       </motion.nav>

//       {/* Mobile Side Menu Overlay */}
//       <AnimatePresence>
//         {isOpen && (
//           <>
//             {/* Backdrop */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setIsOpen(false)}
//               className="fixed inset-0 bg-black/50 z-40 md:hidden"
//             />

//             {/* Side Menu */}
//             <motion.div
//               initial={{ x: '-100%' }}
//               animate={{ x: 0 }}
//               exit={{ x: '-100%' }}
//               transition={{ type: 'tween', duration: 0.3 }}
//               className="fixed left-0 top-0 h-full w-80 bg-white z-50 md:hidden shadow-2xl overflow-y-auto"
//             >
//               {/* Menu Header */}
//               <div className="flex items-center justify-between p-6 border-b">
//                 <h2 className="text-2xl font-bold text-gradient">Khatija Mart</h2>
//                 <button
//                   onClick={() => setIsOpen(false)}
//                   className="text-gray-700 hover:text-primary-600"
//                   aria-label="Close menu"
//                 >
//                   <HiX size={28} />
//                 </button>
//               </div>

//               {/* Menu Items */}
//               <div className="px-4 py-6 space-y-2">
//                 {navLinks.map((link, index) => (
//                   <motion.div
//                     key={link.name}
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: index * 0.1 }}
//                   >
//                     {link.hasDropdown ? (
//                       <div>
//                         <button
//                           onClick={() => setShowMobileDropdown(!showMobileDropdown)}
//                           className="w-full flex items-center justify-between py-3 px-4 rounded-lg hover:bg-primary-50 text-gray-700 font-medium transition-colors"
//                         >
//                           {link.name}
//                           <HiChevronDown
//                             className={`transition-transform duration-200 ${
//                               showMobileDropdown ? 'rotate-180' : ''
//                             }`}
//                           />
//                         </button>

//                         {/* Mobile Dropdown */}
//                         <AnimatePresence>
//                           {showMobileDropdown && (
//                             <motion.div
//                               initial={{ height: 0, opacity: 0 }}
//                               animate={{ height: 'auto', opacity: 1 }}
//                               exit={{ height: 0, opacity: 0 }}
//                               transition={{ duration: 0.2 }}
//                               className="overflow-hidden bg-gray-50 rounded-lg ml-2 mt-1"
//                             >
//                               {productCategories.map((category) => (
//                                 <Link
//                                   key={category.name}
//                                   to={category.path}
//                                   className="block py-2 px-4 text-sm text-gray-700 hover:text-primary-600 transition-colors"
//                                   onClick={() => {
//                                     setIsOpen(false)
//                                     setShowMobileDropdown(false)
//                                   }}
//                                 >
//                                   {category.name}
//                                 </Link>
//                               ))}
//                             </motion.div>
//                           )}
//                         </AnimatePresence>
//                       </div>
//                     ) : (
//                       <Link
//                         to={link.path}
//                         className={`block py-3 px-4 rounded-lg hover:bg-primary-50 transition-colors ${
//                           location.pathname === link.path
//                             ? 'bg-primary-50 text-primary-600 font-semibold'
//                             : 'text-gray-700'
//                         }`}
//                       >
//                         {link.name}
//                       </Link>
//                     )}
//                   </motion.div>
//                 ))}
//               </div>

//               {/* Contact Info in Mobile Menu */}
//               <div className="px-6 py-6 border-t mt-auto">
//                 <p className="text-sm text-gray-600 mb-2">📞 +91 98765 43210</p>
//                 <p className="text-sm text-gray-600">📧 info@khatijamart.com</p>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   )
// }

// export default Navbar

// // ***********************************************************************************


// // src/components/Navbar.jsx
// import { useState, useEffect, useRef } from 'react'
// import { Link, useLocation } from 'react-router-dom'
// import { motion, AnimatePresence } from 'framer-motion'
// import { HiMenu, HiX, HiChevronDown } from 'react-icons/hi'

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false)
//   const [scrolled, setScrolled] = useState(false)
//   const [showDropdown, setShowDropdown] = useState(false)
//   const [showMobileDropdown, setShowMobileDropdown] = useState(false)
//   const location = useLocation()
//   const dropdownRef = useRef(null)

//   // Product categories for dropdown
//   const productCategories = [
//     { name: 'All Products', category: 'All' },
//     { name: 'Water Bottles', category: 'Water Bottles' },
//     { name: 'Umbrellas', category: 'Umbrellas' },
//     { name: 'Home Accessories', category: 'Home Accessories' },
//     { name: 'Kitchen Items', category: 'Kitchen Items' },
//     { name: 'Electronics', category: 'Electronics' },
//     { name: 'Personal Care', category: 'Personal Care' },
//   ]

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 20)
//     }
//     window.addEventListener('scroll', handleScroll)
//     return () => window.removeEventListener('scroll', handleScroll)
//   }, [])

//   useEffect(() => {
//     setIsOpen(false)
//     setShowDropdown(false)
//     setShowMobileDropdown(false)
//   }, [location])

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setShowDropdown(false)
//       }
//     }
//     document.addEventListener('mousedown', handleClickOutside)
//     return () => document.removeEventListener('mousedown', handleClickOutside)
//   }, [])

//   const navLinks = [
//     { name: 'Home', path: '/' },
//     { name: 'Products', path: '/products', hasDropdown: true },
//     { name: 'Menu', path: '/menu' },
//     { name: 'Contact', path: '/contact' },
//   ]

//   return (
//     <>
//       <motion.nav
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         className={`fixed w-full top-0 z-50 transition-all duration-300 ${
//           scrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-20">
//             {/* Logo */}
//             <Link to="/">
//               <motion.div
//                 whileHover={{ scale: 1.05 }}
//                 className="flex items-center"
//               >
//                 <h1 className="text-2xl md:text-3xl font-bold text-gradient">
//                   Khatija Mart
//                 </h1>
//               </motion.div>
//             </Link>

//             {/* Desktop Navigation */}
//             <div className="hidden md:flex items-center space-x-8">
//               {navLinks.map((link) => (
//                 <div key={link.name} className="relative" ref={link.hasDropdown ? dropdownRef : null}>
//                   {link.hasDropdown ? (
//                     <>
//                       <motion.div
//                         whileHover={{ scale: 1.05 }}
//                         onMouseEnter={() => setShowDropdown(true)}
//                         onMouseLeave={() => setShowDropdown(false)}
//                         className="relative"
//                       >
//                         <Link
//                           to={link.path}
//                           className={`flex items-center gap-1 text-gray-700 hover:text-primary-600 font-medium transition-colors ${
//                             location.pathname === link.path ? 'text-primary-600' : ''
//                           }`}
//                         >
//                           {link.name}
//                           <HiChevronDown
//                             className={`transition-transform duration-200 ${
//                               showDropdown ? 'rotate-180' : ''
//                             }`}
//                           />
//                         </Link>

//                         {/* Dropdown Menu */}
//                         <AnimatePresence>
//                           {showDropdown && (
//                             <motion.div
//                               initial={{ opacity: 0, y: -10 }}
//                               animate={{ opacity: 1, y: 0 }}
//                               exit={{ opacity: 0, y: -10 }}
//                               transition={{ duration: 0.2 }}
//                               onMouseEnter={() => setShowDropdown(true)}
//                               onMouseLeave={() => setShowDropdown(false)}
//                               className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2"
//                             >
//                               {productCategories.map((item) => (
//                                 <Link
//                                   key={item.name}
//                                   to={`/products?category=${encodeURIComponent(item.category)}`}
//                                   className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
//                                   onClick={() => setShowDropdown(false)}
//                                 >
//                                   {item.name}
//                                 </Link>
//                               ))}
//                             </motion.div>
//                           )}
//                         </AnimatePresence>
//                       </motion.div>
//                     </>
//                   ) : (
//                     <Link to={link.path}>
//                       <motion.span
//                         whileHover={{ scale: 1.1 }}
//                         className={`text-gray-700 hover:text-primary-600 font-medium transition-colors ${
//                           location.pathname === link.path ? 'text-primary-600' : ''
//                         }`}
//                       >
//                         {link.name}
//                       </motion.span>
//                     </Link>
//                   )}
//                 </div>
//               ))}
//             </div>

//             {/* Mobile Menu Button */}
//             <div className="md:hidden">
//               <button
//                 onClick={() => setIsOpen(!isOpen)}
//                 className="text-gray-700 hover:text-primary-600 focus:outline-none"
//                 aria-label="Toggle menu"
//               >
//                 {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
//               </button>
//             </div>
//           </div>
//         </div>
//       </motion.nav>

//       {/* Mobile Side Menu Overlay */}
//       <AnimatePresence>
//         {isOpen && (
//           <>
//             {/* Backdrop */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setIsOpen(false)}
//               className="fixed inset-0 bg-black/50 z-40 md:hidden"
//             />

//             {/* Side Menu */}
//             <motion.div
//               initial={{ x: '-100%' }}
//               animate={{ x: 0 }}
//               exit={{ x: '-100%' }}
//               transition={{ type: 'tween', duration: 0.3 }}
//               className="fixed left-0 top-0 h-full w-80 bg-white z-50 md:hidden shadow-2xl overflow-y-auto"
//             >
//               {/* Menu Header */}
//               <div className="flex items-center justify-between p-6 border-b">
//                 <h2 className="text-2xl font-bold text-gradient">Khatija Mart</h2>
//                 <button
//                   onClick={() => setIsOpen(false)}
//                   className="text-gray-700 hover:text-primary-600"
//                   aria-label="Close menu"
//                 >
//                   <HiX size={28} />
//                 </button>
//               </div>

//               {/* Menu Items */}
//               <div className="px-4 py-6 space-y-2">
//                 {navLinks.map((link, index) => (
//                   <motion.div
//                     key={link.name}
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: index * 0.1 }}
//                   >
//                     {link.hasDropdown ? (
//                       <div>
//                         <button
//                           onClick={() => setShowMobileDropdown(!showMobileDropdown)}
//                           className="w-full flex items-center justify-between py-3 px-4 rounded-lg hover:bg-primary-50 text-gray-700 font-medium transition-colors"
//                         >
//                           {link.name}
//                           <HiChevronDown
//                             className={`transition-transform duration-200 ${
//                               showMobileDropdown ? 'rotate-180' : ''
//                             }`}
//                           />
//                         </button>

//                         {/* Mobile Dropdown */}
//                         <AnimatePresence>
//                           {showMobileDropdown && (
//                             <motion.div
//                               initial={{ height: 0, opacity: 0 }}
//                               animate={{ height: 'auto', opacity: 1 }}
//                               exit={{ height: 0, opacity: 0 }}
//                               transition={{ duration: 0.2 }}
//                               className="overflow-hidden bg-gray-50 rounded-lg ml-2 mt-1"
//                             >
//                               {productCategories.map((item) => (
//                                 <Link
//                                   key={item.name}
//                                   to={`/products?category=${encodeURIComponent(item.category)}`}
//                                   className="block py-2 px-4 text-sm text-gray-700 hover:text-primary-600 transition-colors"
//                                   onClick={() => {
//                                     setIsOpen(false)
//                                     setShowMobileDropdown(false)
//                                   }}
//                                 >
//                                   {item.name}
//                                 </Link>
//                               ))}
//                             </motion.div>
//                           )}
//                         </AnimatePresence>
//                       </div>
//                     ) : (
//                       <Link
//                         to={link.path}
//                         className={`block py-3 px-4 rounded-lg hover:bg-primary-50 transition-colors ${
//                           location.pathname === link.path
//                             ? 'bg-primary-50 text-primary-600 font-semibold'
//                             : 'text-gray-700'
//                         }`}
//                       >
//                         {link.name}
//                       </Link>
//                     )}
//                   </motion.div>
//                 ))}
//               </div>

//               {/* Contact Info in Mobile Menu */}
//               <div className="px-6 py-6 border-t mt-auto">
//                 <p className="text-sm text-gray-600 mb-2">📞 +91 98765 43210</p>
//                 <p className="text-sm text-gray-600">📧 info@khatijamart.com</p>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   )
// }

// export default Navbar






// src/components/Navbar.jsx
import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX, HiChevronDown } from 'react-icons/hi'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const [showMobileDropdown, setShowMobileDropdown] = useState(false)
  const location = useLocation()
  const dropdownRef = useRef(null)

  // Product categories for dropdown - UPDATED
  const productCategories = [
    { name: 'All Products', category: 'All' },
    { name: 'Dehydrated Fruits', category: 'Dehydrated Fruits' },
    { name: 'Stationary Items', category: 'Stationary Items' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
    setShowDropdown(false)
    setShowMobileDropdown(false)
  }, [location])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products', hasDropdown: true },
    { name: 'Menu', path: '/menu' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center"
              >
                <h1 className="text-2xl md:text-3xl font-bold text-gradient">
                  Khadija Mart
                </h1>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <div key={link.name} className="relative" ref={link.hasDropdown ? dropdownRef : null}>
                  {link.hasDropdown ? (
                    <>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        onMouseEnter={() => setShowDropdown(true)}
                        onMouseLeave={() => setShowDropdown(false)}
                        className="relative"
                      >
                        <Link
                          to={link.path}
                          className={`flex items-center gap-1 text-gray-700 hover:text-primary-600 font-medium transition-colors ${
                            location.pathname === link.path ? 'text-primary-600' : ''
                          }`}
                        >
                          {link.name}
                          <HiChevronDown
                            className={`transition-transform duration-200 ${
                              showDropdown ? 'rotate-180' : ''
                            }`}
                          />
                        </Link>

                        {/* Dropdown Menu */}
                        <AnimatePresence>
                          {showDropdown && (
                            <motion.div
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ duration: 0.2 }}
                              onMouseEnter={() => setShowDropdown(true)}
                              onMouseLeave={() => setShowDropdown(false)}
                              className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2"
                            >
                              {productCategories.map((item) => (
                                <Link
                                  key={item.name}
                                  to={`/products?category=${encodeURIComponent(item.category)}`}
                                  className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                                  onClick={() => setShowDropdown(false)}
                                >
                                  {item.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    </>
                  ) : (
                    <Link to={link.path}>
                      <motion.span
                        whileHover={{ scale: 1.1 }}
                        className={`text-gray-700 hover:text-primary-600 font-medium transition-colors ${
                          location.pathname === link.path ? 'text-primary-600' : ''
                        }`}
                      >
                        {link.name}
                      </motion.span>
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-700 hover:text-primary-600 focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Side Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
            />

            {/* Side Menu */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed left-0 top-0 h-full w-80 bg-white z-50 md:hidden shadow-2xl overflow-y-auto"
            >
              {/* Menu Header */}
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-2xl font-bold text-gradient">Khatija Mart</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-700 hover:text-primary-600"
                  aria-label="Close menu"
                >
                  <HiX size={28} />
                </button>
              </div>

              {/* Menu Items */}
              <div className="px-4 py-6 space-y-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {link.hasDropdown ? (
                      <div>
                        <button
                          onClick={() => setShowMobileDropdown(!showMobileDropdown)}
                          className="w-full flex items-center justify-between py-3 px-4 rounded-lg hover:bg-primary-50 text-gray-700 font-medium transition-colors"
                        >
                          {link.name}
                          <HiChevronDown
                            className={`transition-transform duration-200 ${
                              showMobileDropdown ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        {/* Mobile Dropdown */}
                        <AnimatePresence>
                          {showMobileDropdown && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden bg-gray-50 rounded-lg ml-2 mt-1"
                            >
                              {productCategories.map((item) => (
                                <Link
                                  key={item.name}
                                  to={`/products?category=${encodeURIComponent(item.category)}`}
                                  className="block py-2 px-4 text-sm text-gray-700 hover:text-primary-600 transition-colors"
                                  onClick={() => {
                                    setIsOpen(false)
                                    setShowMobileDropdown(false)
                                  }}
                                >
                                  {item.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        to={link.path}
                        className={`block py-3 px-4 rounded-lg hover:bg-primary-50 transition-colors ${
                          location.pathname === link.path
                            ? 'bg-primary-50 text-primary-600 font-semibold'
                            : 'text-gray-700'
                        }`}
                      >
                        {link.name}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Contact Info in Mobile Menu */}
              <div className="px-6 py-6 border-t mt-auto">
                <p className="text-sm text-gray-600 mb-2">📞 +91 8999326122</p>
                <p className="text-sm text-gray-600">📧 info@khadijamart.com</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar

