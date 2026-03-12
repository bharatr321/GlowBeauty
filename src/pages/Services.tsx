import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Services = () => {
  const serviceCategories = [
    {
      id: 'bridal',
      title: 'Bridal Makeup',
      description: 'Complete bridal packages for your special day. We ensure you look absolutely stunning from every angle.',
      image: '/images/bridal.jpg',
      services: [
        { name: 'HD Bridal Makeup', price: '$250' },
        { name: 'Airbrush Bridal Makeup', price: '$300' },
        { name: 'Pre-Bridal Package (3 Days)', price: '$450' },
        { name: 'Bridesmaid Makeup', price: '$120' },
        { name: 'Trial Makeup Session', price: '$80' },
      ]
    },
    {
      id: 'hair',
      title: 'Hair Styling & Care',
      description: 'From trendy cuts to nourishing spa treatments, give your hair the love it deserves.',
      image: '/images/hair.jpg',
      services: [
        { name: 'Advanced Haircut & Style', price: '$65' },
        { name: 'Global Hair Color', price: 'from $120' },
        { name: 'Highlights / Balayage', price: 'from $150' },
        { name: 'Keratin Treatment', price: 'from $200' },
        { name: 'Hair Spa Deep Conditioning', price: '$55' },
      ]
    },
    {
      id: 'facial',
      title: 'Facial & Skin Care',
      description: 'Rejuvenate your skin with our customized facials using premium professional products.',
      image: '/images/facial.jpg',
      services: [
        { name: 'Glow Signature Facial', price: '$85' },
        { name: 'Anti-Aging Gold Facial', price: '$120' },
        { name: 'Acne Treatment Facial', price: '$95' },
        { name: 'Fruit Cleanup', price: '$45' },
        { name: 'De-Tan Treatment', price: '$40' },
      ]
    },
    {
      id: 'waxing',
      title: 'Threading & Waxing',
      description: 'Smooth, hair-free skin with our gentle and hygienic hair removal services.',
      image: '/images/waxing.jpg',
      services: [
        { name: 'Eyebrow Threading', price: '$15' },
        { name: 'Full Face Threading', price: '$35' },
        { name: 'Full Arms & Legs Waxing', price: '$65' },
        { name: 'Bikini Wax', price: '$45' },
        { name: 'Full Body Wax (Rica)', price: '$120' },
      ]
    },
    {
      id: 'nails',
      title: 'Manicure & Pedicure',
      description: 'Pamper your hands and feet with our relaxing nail care treatments.',
      image: '/images/nails.jpg',
      services: [
        { name: 'Classic Manicure', price: '$30' },
        { name: 'Spa Pedicure', price: '$45' },
        { name: 'Gel Polish Application', price: '$40' },
        { name: 'Acrylic Nail Extensions', price: '$75' },
        { name: 'Nail Art (Per Finger)', price: '$5' },
      ]
    }
  ];

  return (
    <div className="pt-20 pb-24 bg-gray-50">
      {/* Page Header */}
      <div className="bg-white py-16 mb-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Our Services & Pricing</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our comprehensive range of beauty treatments. All prices are starting rates and may vary based on specific requirements.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-24">
          {serviceCategories.map((category, index) => (
            <motion.div 
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-3xl overflow-hidden shadow-xl h-[400px]">
                  <img 
                    src={category.image} 
                    alt={category.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <h2 className="absolute bottom-6 left-8 text-3xl font-serif font-bold text-white">
                    {category.title}
                  </h2>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2">
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  {category.description}
                </p>
                
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <ul className="space-y-4">
                    {category.services.map((service, idx) => (
                      <li key={idx} className="flex justify-between items-center border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                        <span className="text-gray-800 font-medium">{service.name}</span>
                        <span className="text-rose-500 font-bold font-serif">{service.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mt-8">
                  <Link 
                    to="/booking" 
                    state={{ selectedService: category.title }}
                    className="inline-block bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white px-6 py-3 rounded-full font-medium transition-colors"
                  >
                    Book {category.title}
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
