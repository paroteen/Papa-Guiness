import { motion } from 'motion/react';
import { Calendar, Users, Home } from 'lucide-react';
import { useState } from 'react';

export default function Booking() {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="pt-24 pb-16 bg-brand-bg min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-5xl font-bold text-brand-ink mb-4"
          >
            Book Your Stay
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg"
          >
            Fill out the form below to request a reservation. We will confirm availability shortly.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden"
        >
          <div className="p-8 md:p-12">
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              
              {/* Stay Details */}
              <div>
                <h3 className="text-xl font-serif font-bold text-brand-ink mb-6 border-b border-gray-100 pb-2">Stay Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Calendar size={16} className="text-brand-gold" /> Check-in Date
                    </label>
                    <input 
                      type="date" 
                      min={today}
                      value={checkIn}
                      onChange={(e) => {
                        setCheckIn(e.target.value);
                        if (checkOut && e.target.value > checkOut) {
                          setCheckOut(e.target.value);
                        }
                      }}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Calendar size={16} className="text-brand-gold" /> Check-out Date
                    </label>
                    <input 
                      type="date" 
                      min={checkIn || today}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Home size={16} className="text-brand-gold" /> Room Type
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent appearance-none bg-white">
                      <option value="">Select a room...</option>
                      <option value="studio">Standard Studio ($45/night)</option>
                      <option value="1bed">One Bedroom Apartment ($65/night)</option>
                      <option value="2bed">Two Bedroom Suite ($95/night)</option>
                      <option value="deluxe">Deluxe Studio ($55/night)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Users size={16} className="text-brand-gold" /> Number of Guests
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent appearance-none bg-white">
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4+ Guests</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Guest Details */}
              <div>
                <h3 className="text-xl font-serif font-bold text-brand-ink mb-6 border-b border-gray-100 pb-2">Guest Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">First Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent"
                      required
                    />
                  </div>
                </div>
                <div className="mt-6 space-y-2">
                  <label className="text-sm font-medium text-gray-700">Special Requests (Optional)</label>
                  <textarea 
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent resize-none"
                    placeholder="E.g., Airport pickup, early check-in..."
                  ></textarea>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <button 
                  type="submit"
                  className="flex-1 bg-brand-ink hover:bg-brand-ink/90 text-white px-8 py-4 rounded-xl font-medium transition-colors uppercase tracking-wider"
                >
                  Request Booking
                </button>
                <a 
                  href="https://wa.me/250700000000" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-xl font-medium transition-colors uppercase tracking-wider"
                >
                  Book via WhatsApp
                </a>
              </div>
              <p className="text-center text-sm text-gray-500 mt-4">
                No payment is required at this step. We will contact you to confirm your reservation.
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
