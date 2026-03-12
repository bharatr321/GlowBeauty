import { motion } from 'framer-motion';
import { Award, Users, Heart, Shield } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-20 pb-24">
      {/* Page Header */}
      <div className="bg-rose-50 py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">About Glow Beauty</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your trusted destination for premium beauty treatments and self-care since 2015.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img 
              src="/images/about.jpg" 
              alt="Glow Beauty Salon Interior" 
              className="rounded-2xl shadow-xl w-full h-[500px] object-cover"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                Founded with a passion for helping women feel confident and beautiful, Glow Beauty Parlour has grown from a small neighborhood salon to a premier beauty destination.
              </p>
              <p>
                We believe that beauty is not just about how you look, but how you feel. That's why we've created a sanctuary where you can escape the hustle and bustle of daily life and focus entirely on your well-being.
              </p>
              <p>
                Our philosophy centers around enhancing your natural features rather than masking them. We use only the finest products and stay updated with the latest trends and techniques in the beauty industry.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We are committed to providing an exceptional experience from the moment you walk through our doors.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, title: 'Expert Team', desc: 'Our beauticians are certified professionals with years of specialized experience.' },
              { icon: Shield, title: 'Hygiene First', desc: 'We maintain strict sterilization protocols for all our tools and equipment.' },
              { icon: Heart, title: 'Personalized Care', desc: 'Every treatment is tailored to your unique skin type and personal preferences.' },
              { icon: Award, title: 'Premium Products', desc: 'We partner with top global beauty brands to ensure the best results.' }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                <div className="mx-auto h-16 w-16 bg-rose-50 rounded-full flex items-center justify-center mb-6 text-rose-500">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold font-serif text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Meet Our Experts</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">The talented professionals behind your beautiful transformations.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Jenkins', role: 'Lead Hair Stylist', img: '/images/hair.jpg' },
              { name: 'Priya Sharma', role: 'Bridal Makeup Artist', img: '/images/bridal.jpg' },
              { name: 'Elena Rodriguez', role: 'Skincare Specialist', img: '/images/facial.jpg' }
            ].map((member, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl mb-4 h-80">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold font-serif text-gray-900">{member.name}</h3>
                  <p className="text-rose-500 font-medium">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
