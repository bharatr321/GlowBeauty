import { Link } from 'react-router-dom';
import { Sparkles, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Sparkles className="h-6 w-6 text-rose-400" />
              <span className="font-serif text-2xl font-bold text-white">Glow<span className="text-rose-400">Beauty</span></span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Enhancing your natural beauty with our premium salon services. Experience luxury and care in every visit.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-rose-500 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-rose-500 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-rose-500 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-serif">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-400 hover:text-rose-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-rose-400 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-rose-400 transition-colors">Services</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-rose-400 transition-colors">Gallery</Link></li>
              <li><Link to="/booking" className="text-gray-400 hover:text-rose-400 transition-colors">Book Appointment</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-rose-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-serif">Our Services</h3>
            <ul className="space-y-3">
              <li className="text-gray-400">Bridal Makeup</li>
              <li className="text-gray-400">Hair Styling & Cuts</li>
              <li className="text-gray-400">Facial & Skin Care</li>
              <li className="text-gray-400">Threading & Waxing</li>
              <li className="text-gray-400">Manicure & Pedicure</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-serif">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-rose-400 mt-1 flex-shrink-0" />
                <span className="text-gray-400">123 Beauty Boulevard, Fashion District, City 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-rose-400 flex-shrink-0" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-rose-400 flex-shrink-0" />
                <span className="text-gray-400">hello@glowbeauty.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Glow Beauty Parlour. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="hover:text-rose-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-rose-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
