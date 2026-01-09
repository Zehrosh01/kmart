
// src/components/Footer.jsx
import { Link } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa'
import { motion } from 'framer-motion'

const Footer = () => {
  const socialLinks = [
    { icon: FaFacebook, href: '#', label: 'Facebook' },
    { icon: FaInstagram, href: '#', label: 'Instagram' },
    { icon: FaTwitter, href: '#', label: 'Twitter' },
    { icon: FaWhatsapp, href: 'https://wa.me/918999326122', label: 'WhatsApp' },
  ]

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Khadija Mart</h3>
            <p className="text-gray-400 mb-4">
              Your trusted wholesale & retail supplier for quality products at the best prices.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -2 }}
                  className="text-gray-400 hover:text-primary-400 transition-colors p-2 rounded-lg hover:bg-gray-800"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Products', 'Menu', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="hover:text-primary-400 transition-colors flex items-center gap-2 py-1"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info - PROPERLY ARRANGED */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Contact Us</h4>
            <div className="space-y-4">
              {/* Address */}
              <div className="flex items-start gap-3 p-3 bg-gray-800/50 rounded-lg">
                <FaMapMarkerAlt className="text-primary-400 mt-1 flex-shrink-0" size={18} />
                <div className="text-sm text-gray-300 leading-relaxed">
                  <p>Plot No. 03, Laxminarayan Marg</p>
                  <p>Near Naka No. 02, Kamptee Road</p>
                  <p>Raza Town, Mhasala, Nagpur</p>
                  <p className="text-xs text-gray-400 mt-1">Maharashtra - 440026</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors">
                <FaEnvelope className="text-primary-400 flex-shrink-0" size={18} />
                <a
                  href="mailto:info@khatijamart.com"
                  className="text-gray-300 hover:text-primary-400 font-medium transition-colors"
                >
                  info@khatijamart.com
                </a>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors">
                <FaPhone className="text-primary-400 flex-shrink-0" size={18} />
                <a
                  href="tel:+918999326122"
                  className="text-gray-300 hover:text-primary-400 font-semibold transition-colors"
                >
                  +91 89993 26122
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Khadija Mart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
