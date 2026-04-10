import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, ArrowRight, Star, ShieldCheck, MapPin, Coffee } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2070&auto=format&fit=crop" 
            alt="Restaurant Table with Flowers" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center text-white mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm md:text-base uppercase tracking-[0.3em] font-medium mb-4 text-brand-gold">
              Welcome to Kigali
            </p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              Your Comfortable <br className="hidden md:block" /> Stay in Kigali
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 text-white/90">
              Experience the perfect blend of modern luxury and Rwandan hospitality at Papa Guinness Hotel Apartment in Kagarama.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/booking" 
                className="bg-brand-gold hover:bg-brand-gold-dark text-white px-8 py-4 rounded-full text-sm font-medium uppercase tracking-wider transition-colors w-full sm:w-auto"
              >
                Book Now
              </Link>
              <Link 
                to="/rooms" 
                className="bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 text-white px-8 py-4 rounded-full text-sm font-medium uppercase tracking-wider transition-colors w-full sm:w-auto"
              >
                View Rooms
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Quick Booking Bar */}
        <div className="absolute bottom-0 left-0 right-0 transform translate-y-1/2 z-20 px-4">
          <div className="container mx-auto max-w-5xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-white rounded-2xl shadow-xl p-4 md:p-6 flex flex-col md:flex-row items-center gap-4"
            >
              <div className="flex-1 w-full flex items-center gap-3 border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:pr-4">
                <Calendar className="text-brand-gold shrink-0" />
                <div className="flex-1">
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Check In</p>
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
                    className="w-full text-brand-ink font-medium focus:outline-none bg-transparent" 
                  />
                </div>
              </div>
              <div className="flex-1 w-full flex items-center gap-3 border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:pr-4">
                <Calendar className="text-brand-gold shrink-0" />
                <div className="flex-1">
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Check Out</p>
                  <input 
                    type="date" 
                    min={checkIn || today}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full text-brand-ink font-medium focus:outline-none bg-transparent" 
                  />
                </div>
              </div>
              <div className="flex-1 w-full flex items-center gap-3 pb-4 md:pb-0">
                <Users className="text-brand-gold shrink-0" />
                <div className="flex-1">
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Guests</p>
                  <select className="w-full text-brand-ink font-medium focus:outline-none bg-transparent appearance-none">
                    <option>1 Guest</option>
                    <option>2 Guests</option>
                    <option>3 Guests</option>
                    <option>4+ Guests</option>
                  </select>
                </div>
              </div>
              <button 
                onClick={() => navigate('/booking')}
                className="w-full md:w-auto bg-brand-ink hover:bg-brand-ink/90 text-white px-8 py-4 rounded-xl font-medium transition-colors"
              >
                Check Availability
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Spacer for the overlapping booking bar */}
      <div className="h-48 md:h-32"></div>

      {/* Highlights Section */}
      <section className="py-16 md:py-24 bg-brand-bg">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-ink mb-6">Why Stay With Us?</h2>
            <p className="text-gray-600 text-lg">We offer more than just a place to sleep. Experience the perfect combination of comfort, convenience, and affordability.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <ShieldCheck size={32} />, title: "Safe & Secure", desc: "24/7 security and a safe neighborhood in Kagarama." },
              { icon: <MapPin size={32} />, title: "Convenient Location", desc: "Easy access to Kigali city center, airport, and local attractions." },
              { icon: <Coffee size={32} />, title: "Modern Amenities", desc: "Fast Wi-Fi, fully equipped kitchens, and comfortable living spaces." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-16 h-16 mx-auto bg-brand-gold/10 text-brand-gold rounded-full flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-2xl font-bold text-brand-ink mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <p className="text-brand-gold font-medium uppercase tracking-wider mb-2">Our Accommodations</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-ink">Featured Apartments</h2>
            </div>
            <Link to="/rooms" className="flex items-center gap-2 text-brand-ink font-medium hover:text-brand-gold transition-colors group">
              View All Rooms <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Standard Studio", price: "$45", img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop" },
              { name: "One Bedroom Apartment", price: "$65", img: "https://images.unsplash.com/photo-1502672260266-1c1e52409818?q=80&w=1974&auto=format&fit=crop" },
              { name: "Two Bedroom Suite", price: "$95", img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074&auto=format&fit=crop" }
            ].map((room, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-6">
                  <img 
                    src={room.img} 
                    alt={room.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full font-medium text-brand-ink">
                    {room.price} <span className="text-sm text-gray-500 font-normal">/ night</span>
                  </div>
                </div>
                <h3 className="font-serif text-2xl font-bold text-brand-ink mb-2 group-hover:text-brand-gold transition-colors">{room.name}</h3>
                <p className="text-gray-600 mb-4">Spacious, comfortable, and fully equipped for your stay.</p>
                <Link to="/booking" className="inline-flex items-center gap-2 text-brand-gold font-medium uppercase tracking-wider text-sm hover:text-brand-gold-dark transition-colors">
                  Book This Room <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-brand-ink text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Guest Experiences</h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">Don't just take our word for it. Here's what our guests have to say about their stay at Papa Guinness.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah M.", location: "UK", text: "Absolutely loved my stay! The apartment was clean, the staff was incredibly helpful, and the location in Kagarama is perfect and quiet." },
              { name: "David K.", location: "Rwanda", text: "Great value for money. The kitchen facilities were excellent and the Wi-Fi was fast enough for me to work remotely without any issues." },
              { name: "Elena R.", location: "USA", text: "A hidden gem in Kigali. The hospitality is unmatched. I felt safe and very comfortable throughout my two-week stay." }
            ].map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/5 p-8 rounded-2xl border border-white/10"
              >
                <div className="flex gap-1 text-brand-gold mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-white/90 text-lg leading-relaxed mb-6 font-serif italic">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center text-xl font-serif font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-medium">{review.name}</h4>
                    <p className="text-sm text-white/50">{review.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
