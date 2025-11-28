import { motion } from 'framer-motion'
import { FaBox, FaShoppingBag, FaTruck, FaHandshake } from 'react-icons/fa'

const Menu = () => {
  const services = [
    {
      icon: FaBox,
      title: 'Wholesale Supply',
      description: 'Bulk orders at competitive wholesale prices for retailers and businesses',
      features: ['Minimum order quantity available', 'Volume discounts', 'Regular supply guaranteed'],
    },
    {
      icon: FaShoppingBag,
      title: 'Retail Products',
      description: 'Individual product sales for personal and small-scale requirements',
      features: ['No minimum order', 'Quality assured', 'Best market prices'],
    },
    {
      icon: FaTruck,
      title: 'Delivery Services',
      description: 'Fast and reliable delivery across all major cities in India',
      features: ['Same-day delivery available', 'Pan-India shipping', 'Order tracking'],
    },
    {
      icon: FaHandshake,
      title: 'Business Partnership',
      description: 'Partner with us for long-term supply agreements and exclusive deals',
      features: ['Customized pricing', 'Priority support', 'Flexible payment terms'],
    },
  ]

  const categories = [
    { name: 'Water Bottles', items: ['Plastic Bottles', 'Steel Bottles', 'Glass Bottles', 'Kids Bottles'] },
    { name: 'Umbrellas', items: ['Regular Umbrellas', 'Folding Umbrellas', 'Kids Umbrellas', 'Golf Umbrellas'] },
    { name: 'Home Accessories', items: ['Night Lights', 'Wall Clocks', 'Photo Frames', 'Decorative Items'] },
    { name: 'Kitchen Items', items: ['Storage Containers', 'Lunch Boxes', 'Water Jugs', 'Kitchen Tools'] },
    { name: 'Personal Care', items: ['Grooming Kits', 'Travel Sets', 'Beauty Accessories', 'Health Products'] },
    { name: 'Electronics', items: ['Mobile Accessories', 'Headphones', 'Chargers', 'Power Banks'] },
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
            Services & Categories
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our comprehensive range of services and product categories
          </p>
        </motion.div>

        {/* Services Section */}
        <section className="mb-20">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-gray-900 mb-8"
          >
            Our Services
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-xl shadow-lg"
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-100 text-primary-600 rounded-lg">
                      <service.icon size={28} />
                    </div>
                  </div>
                  <div className="ml-4 flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center text-sm text-gray-700">
                          <span className="w-1.5 h-1.5 bg-primary-600 rounded-full mr-2"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Product Categories */}
        <section>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-gray-900 mb-8"
          >
            Product Categories
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-xl shadow-lg"
              >
                <h3 className="text-xl font-bold text-primary-600 mb-4">{category.name}</h3>
                <ul className="space-y-2">
                  {category.items.map((item) => (
                    <li key={item} className="text-gray-700 flex items-center">
                      <span className="w-2 h-2 bg-secondary-500 rounded-full mr-3"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-12 text-center text-white"
        >
          <h2 className="text-3xl font-bold mb-4">Need a Custom Solution?</h2>
          <p className="text-xl text-primary-100 mb-8">
            Contact us for specialized requirements and bulk orders
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-xl"
            onClick={() => window.location.href = '/contact'}
          >
            Get in Touch
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

export default Menu
