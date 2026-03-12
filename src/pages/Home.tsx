import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Clock, Heart, Sparkles } from 'lucide-react';

const Home = () => {
  const services = [
    {
      title: 'Facial & Skin Care',
      image: '/images/facial.jpg',
      desc: 'Rejuvenate your skin with our premium facial treatments.',
    },
    {
      title: 'Hair Styling',
      image: '/images/hair.jpg',
      desc: 'Transform your look with expert cuts, color, and styling.',
    },
    {
      title: 'Bridal Makeup',
      image: '/images/bridal.jpg',
      desc: 'Look stunning on your special day with our bridal packages.',
    },
    {
      title: 'Nail Care',
      image: '/images/nails.jpg',
      desc: 'Manicures and pedicures that keep your hands and feet gorgeous.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero.jpg" 
            alt="Beautiful woman with natural makeup" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-rose-100 text-rose-600 font-medium text-sm mb-6 uppercase tracking-wider">
              Welcome to Glow Beauty
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-gray-900 leading-tight mb-6">
              Enhancing Your <br/><span className="text-rose-500 italic">Natural Beauty</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-lg leading-relaxed">
              Experience the perfect blend of luxury and expertise. Let our professional beauticians bring out the best version of you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/booking" 
                className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-4 rounded-full font-medium text-lg transition-all shadow-lg shadow-rose-200 flex items-center justify-center gap-2 group"
              >
                Book Appointment
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/services" 
                className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-8 py-4 rounded-full font-medium text-lg transition-all flex items-center justify-center"
              >
                Explore Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-rose-50">
              <div className="h-14 w-14 bg-rose-100 rounded-full flex items-center justify-center mb-4 text-rose-500">
                <Star className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-2 text-gray-900">Expert Staff</h3>
              <p className="text-gray-600">Our beauticians are highly trained professionals with years of experience.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-rose-50">
              <div className="h-14 w-14 bg-rose-100 rounded-full flex items-center justify-center mb-4 text-rose-500">
                <Heart className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-2 text-gray-900">Premium Products</h3>
              <p className="text-gray-600">We use only top-tier, skin-friendly products for all our treatments.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-rose-50">
              <div className="h-14 w-14 bg-rose-100 rounded-full flex items-center justify-center mb-4 text-rose-500">
                <Clock className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-2 text-gray-900">Relaxing Ambience</h3>
              <p className="text-gray-600">A peaceful environment designed to help you unwind and rejuvenate.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight Section */}
      <section className="py-24 bg-rose-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Sparkles className="h-8 w-8 text-rose-400 mx-auto mb-4" />
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Our Featured Services</h2>
            <p className="text-gray-600 text-lg">
              Discover our range of beauty treatments tailored to make you look and feel extraordinary.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="h-64 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold font-serif mb-2 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{service.desc}</p>
                  <Link to="/services" className="text-rose-500 font-medium hover:text-rose-600 flex items-center gap-1">
                    Read more <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/services" 
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-rose-500 text-rose-500 hover:bg-rose-500 hover:text-white rounded-full font-medium transition-colors"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gray-900 z-0">
          <img 
            src="/images/about.jpg" 
            alt="Salon interior" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Ready to Shine?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Book your appointment today and let us pamper you. Walk-ins are welcome, but appointments guarantee your spot.
          </p>
          <Link 
            to="/booking" 
            className="inline-block bg-rose-500 hover:bg-rose-600 text-white px-10 py-4 rounded-full font-bold text-lg transition-colors shadow-lg shadow-rose-500/30"
          >
            Book Your Visit Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
