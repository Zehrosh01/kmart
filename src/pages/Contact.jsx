// import { motion } from 'framer-motion'
// import ContactForm from '../components/ContactForm'
// import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaClock } from 'react-icons/fa'

// const Contact = () => {
//   const contactInfo = [
// {
//   icon: FaMapMarkerAlt,
//   title: 'Address',
//   details: [
//     'Plot No. 03, Laxminarayan Marg',
//     'Near Naka No. 02, Kamptee Road',
//     'Raza Town, Mhasala, Nagpur',
//     'Maharashtra, India - 440026',
//   ],
// }
// ,
//     {
//       icon: FaEnvelope,
//       title: 'Email',
//       details: ['info@khadijamart.com'],
//     },
//     {
//       icon: FaPhone,
//       title: 'Phone',
//       details: ['+91 8999326122'],
//     },
//     {
//       icon: FaClock,
//       title: 'Business Hours',
//       details: ['Monday - Saturday', '9:00 AM - 7:00 PM', 'Sunday - Closed'],
//     },
//   ]

//   return (
//     <div className="pt-20 min-h-screen bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-16"
//         >
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             Get in Touch
//           </h1>
//           <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//             Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
//           {/* Contact Form */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.2 }}
//             className="bg-white p-8 rounded-2xl shadow-lg"
//           >
//             <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
//             <ContactForm />
//           </motion.div>

//           {/* Contact Information */}
//           <motion.div
//             initial={{ opacity: 0, x: 30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.3 }}
//             className="space-y-8"
//           >
//             {contactInfo.map((info, index) => (
//               <motion.div
//                 key={info.title}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.4 + index * 0.1 }}
//                 whileHover={{ x: 10 }}
//                 className="bg-white p-6 rounded-xl shadow-lg flex items-start"
//               >
//                 <div className="flex-shrink-0">
//                   <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-lg">
//                     <info.icon size={24} />
//                   </div>
//                 </div>
//                 <div className="ml-4">
//                   <h3 className="text-lg font-bold text-gray-900 mb-2">{info.title}</h3>
//                   {info.details.map((detail) => (
//                     <p key={detail} className="text-gray-600">
//                       {detail}
//                     </p>
//                   ))}
//                 </div>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>

//         {/* Map Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="bg-white p-4 rounded-2xl shadow-lg"
//         >
//           <h2 className="text-2xl font-bold text-gray-900 mb-6 px-4">Find Us Here</h2>
//           <div className="w-full h-96 bg-gray-200 rounded-xl overflow-hidden">
//             <iframe
//               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119065.02905823676!2d78.99010825820312!3d21.161065700000007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5a31faf13%3A0x19b37d06d0bb3e2b!2sNagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
//               width="100%"
//               height="100%"
//               style={{ border: 0 }}
//               allowFullScreen=""
//               loading="lazy"
//               referrerPolicy="no-referrer-when-downgrade"
//               title="Khadija Mart Location"
//             ></iframe>
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   )
// }

// export default Contact


import { motion } from 'framer-motion'
import ContactForm from '../components/ContactForm'
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaClock } from 'react-icons/fa'

const Contact = () => {
  const contactInfo = [
    {
      icon: FaMapMarkerAlt,
      title: 'Address',
      details: [
        'Plot No. 03, Laxminarayan Marg',
        'Near Naka No. 02, Kamptee Road',
        'Raza Town, Mhasala, Nagpur',
        'Maharashtra, India - 440026',
      ],
    },
    {
      icon: FaEnvelope,
      title: 'Email',
      details: ['info@khadijamart.com'],
      isLink: true,
      link: 'mailto:info@khadijamart.com'
    },
    {
      icon: FaPhone,
      title: 'Phone',
      details: ['+91 8999326122'],
      isLink: true,
      link: 'tel:+918999326122'
    },
    {
      icon: FaClock,
      title: 'Business Hours',
      details: ['Monday - Saturday', '9:00 AM - 7:00 PM', 'Sunday - Closed'],
    },
  ]

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-2xl shadow-lg"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
            <ContactForm />
          </motion.div>

          {/* Contact Information - CLICKABLE ADDED */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-8"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ x: 10 }}
                className="bg-white p-6 rounded-xl shadow-lg flex items-start"
              >
                <div className="flex-shrink-0">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-lg">
                    <info.icon size={24} />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{info.title}</h3>
                  {info.details.map((detail, detailIndex) => (
                    <div key={detailIndex}>
                      {info.isLink ? (
                        <a 
                          href={info.link} 
                          className="text-gray-600 hover:text-primary-600 hover:underline font-medium transition-colors"
                        >
                          {detail}
                        </a>
                      ) : (
                        <p className="text-gray-600">{detail}</p>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-4 rounded-2xl shadow-lg"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 px-4">Find Us Here</h2>
          <div className="w-full h-96 bg-gray-200 rounded-xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119065.02905823676!2d78.99010825820312!3d21.161065700000007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5a31faf13%3A0x19b37d06d0bb3e2b!2sNagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Khadija Mart Location"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Contact



// import { motion } from 'framer-motion'
// import ContactForm from '../components/ContactForm'
// import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaClock } from 'react-icons/fa'

// const Contact = () => {
//   const contactInfo = [
//     {
//       icon: FaMapMarkerAlt,
//       title: 'Visit Us',
//       details: [
//         'Plot No. 03, Laxminarayan Marg',
//         'Near Naka No. 02, Kamptee Road',
//         'Raza Town, Mhasala, Nagpur',
//         'Maharashtra, India - 440026',
//       ],
//     },
//     {
//       icon: FaEnvelope,
//       title: 'Email Us',
//       details: ['info@khadijamart.com'],
//       link: 'mailto:info@khadijamart.com',
//     },
//     {
//       icon: FaPhone,
//       title: 'Call Us',
//       details: ['+91 89993 26122'],
//       link: 'tel:+918999326122',
//     },
//     {
//       icon: FaClock,
//       title: 'Business Hours',
//       details: ['Monday - Saturday', '9:00 AM - 7:00 PM', 'Sunday - Closed'],
//     },
//   ]

//   return (
//     <div className="pt-20 min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
//         {/* Hero Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-20"
//         >
//           <div className="inline-flex items-center gap-3 bg-primary-100 px-6 py-3 rounded-full mb-6">
//             <FaEnvelope className="text-primary-600" size={20} />
//             <span className="text-sm font-semibold text-primary-800 tracking-wide">GET IN TOUCH</span>
//           </div>
//           <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-primary-600 to-blue-600 bg-clip-text text-transparent mb-6">
//             Contact Khadija Mart
//           </h1>
//           <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
//             Ready to place an order or have questions? We're here to help!
//           </p>
//         </motion.div>

//         {/* Main Content Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
//           {/* Contact Form */}
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8 }}
//             className="bg-white/80 backdrop-blur-xl p-8 lg:p-12 rounded-3xl shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-500"
//           >
//             <div className="flex items-center gap-3 mb-8 p-4 bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl">
//               <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
//                 <FaEnvelope className="text-white" size={20} />
//               </div>
//               <div>
//                 <h2 className="text-2xl font-bold text-gray-900">Send Message</h2>
//                 <p className="text-sm text-gray-600">We'll respond within 24 hours</p>
//               </div>
//             </div>
//             <ContactForm />
//           </motion.div>

//           {/* Contact Cards */}
//           <motion.div
//             initial={{ opacity: 0, x: 50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="space-y-6 lg:space-y-8"
//           >
//             {contactInfo.map((info, index) => (
//               <motion.div
//                 key={info.title}
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.5 + index * 0.1 }}
//                 whileHover={{ 
//                   scale: 1.02, 
//                   y: -5,
//                   boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)'
//                 }}
//                 className="group bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/50 hover:bg-white transition-all duration-500 cursor-pointer"
//               >
//                 <div className="flex items-start gap-6">
//                   <div className="flex-shrink-0 pt-1">
//                     <div className="w-16 h-16 bg-gradient-to-br from-primary-500 via-primary-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-all duration-300">
//                       <info.icon className="text-white drop-shadow-md" size={24} />
//                     </div>
//                   </div>
                  
//                   <div className="flex-1 min-w-0">
//                     <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors">
//                       {info.title}
//                     </h3>
//                     {info.details.map((detail, detailIndex) => (
//                       <div key={detailIndex} className="mb-2 last:mb-0">
//                         {info.link ? (
//                           <a
//                             href={info.link}
//                             className="group/link inline-flex items-center gap-2 text-lg font-semibold text-gray-800 hover:text-primary-600 hover:underline transition-all duration-300 transform hover:translate-x-1"
//                           >
//                             <span>{detail}</span>
//                             <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                             </svg>
//                           </a>
//                         ) : (
//                           <p className="text-gray-700 leading-relaxed">{detail}</p>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>

//         {/* Interactive Map Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="group relative bg-white/90 backdrop-blur-xl p-8 lg:p-12 rounded-3xl shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-700"
//         >
//           <div className="flex items-center gap-4 mb-8 p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl group-hover:scale-105 transition-all">
//             <div className="w-14 h-14 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
//               <FaMapMarkerAlt className="text-white" size={22} />
//             </div>
//             <div>
//               <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">Find Us Here</h2>
//               <p className="text-lg text-emerald-700 font-semibold">Plot No. 03, Laxminarayan Marg, Nagpur</p>
//             </div>
//           </div>
          
//           <div className="relative overflow-hidden rounded-2xl shadow-2xl">
//             <iframe
//               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119065.02905823676!2d78.99010825820312!3d21.161065700000007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5a31faf13%3A0x19b37d06d0bb3e2b!2sNagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
//               width="100%"
//               height="450"
//               style={{ border: 0, borderRadius: '16px' }}
//               allowFullScreen=""
//               loading="lazy"
//               referrerPolicy="no-referrer-when-downgrade"
//               title="Khadija Mart Location - Nagpur"
//               className="w-full h-[450px] rounded-2xl"
//             />
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   )
// }

// export default Contact
