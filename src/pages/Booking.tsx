import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Phone, Mail, CheckCircle2 } from 'lucide-react';

const Booking = () => {
  const location = useLocation();
  const preSelectedService = location.state?.selectedService || '';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: preSelectedService,
    date: '',
    time: '',
    notes: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    'Bridal Makeup',
    'Hair Styling & Care',
    'Facial & Skin Care',
    'Threading & Waxing',
    'Manicure & Pedicure',
    'Other / Custom Package'
  ];

  const timeSlots = [
    '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
    '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM',
    '06:00 PM'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 800);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center pt-20 pb-24 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 rounded-3xl shadow-xl max-w-lg w-full text-center border border-gray-100"
        >
          <div className="h-24 w-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-12 w-12 text-green-500" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Thank you, {formData.name}. Your appointment for <span className="font-semibold text-gray-900">{formData.service}</span> on <span className="font-semibold text-gray-900">{formData.date}</span> at <span className="font-semibold text-gray-900">{formData.time}</span> has been received. We will contact you shortly to confirm.
          </p>
          <button 
            onClick={() => {
              setIsSubmitted(false);
              setFormData({...formData, date: '', time: '', notes: ''});
            }}
            className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-full font-medium transition-colors"
          >
            Book Another Appointment
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-24 bg-rose-50/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Book an Appointment</h1>
          <p className="text-lg text-gray-600">
            Schedule your visit to Glow Beauty Parlour. We can't wait to pamper you!
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100"
        >
          <div className="md:flex">
            {/* Left side info */}
            <div className="bg-gray-900 text-white p-10 md:w-1/3 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-serif font-bold mb-6">Booking Information</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  Please fill out the form to request an appointment. Note that this is a request, and we will contact you to confirm the exact time based on availability.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <Clock className="h-6 w-6 text-rose-400" />
                    <div>
                      <p className="font-medium">Opening Hours</p>
                      <p className="text-sm text-gray-400">Mon - Sun: 10:00 AM - 7:00 PM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="h-6 w-6 text-rose-400" />
                    <div>
                      <p className="font-medium">Call Us</p>
                      <p className="text-sm text-gray-400">+1 (555) 123-4567</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="p-10 md:w-2/3">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
                        placeholder="Jane Doe"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Phone className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address (Optional)</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="pl-10 w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>

                {/* Service */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Service *</label>
                  <select
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-rose-500 focus:border-rose-500 outline-none transition-all bg-white"
                  >
                    <option value="" disabled>Choose a service...</option>
                    {services.map((s, i) => (
                      <option key={i} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Calendar className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="date"
                        name="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={formData.date}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Time */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Clock className="h-5 w-5 text-gray-400" />
                      </div>
                      <select
                        name="time"
                        required
                        value={formData.time}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-rose-500 focus:border-rose-500 outline-none transition-all bg-white"
                      >
                        <option value="" disabled>Select time...</option>
                        {timeSlots.map((t, i) => (
                          <option key={i} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests / Notes</label>
                  <textarea
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-rose-500 focus:border-rose-500 outline-none transition-all resize-none"
                    placeholder="Any specific requirements or questions?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-rose-200 flex justify-center items-center gap-2"
                >
                  Confirm Booking Request
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Booking;
