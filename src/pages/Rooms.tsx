import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Wifi, Coffee, Car, Tv, Wind, Shield } from 'lucide-react';

export default function Rooms() {
  const rooms = [
    {
      id: 1,
      name: "Standard Studio",
      price: "$45",
      description: "Perfect for solo travelers or couples. A cozy, well-designed space with everything you need for a comfortable stay in Kigali.",
      features: ["Free Wi-Fi", "Kitchenette", "Smart TV", "Air Conditioning", "En-suite Bathroom"],
      img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "One Bedroom Apartment",
      price: "$65",
      description: "Spacious apartment featuring a separate living area and bedroom. Ideal for longer stays or business travelers needing extra space.",
      features: ["Free Wi-Fi", "Full Kitchen", "Living Area", "Balcony", "Washing Machine"],
      img: "https://images.unsplash.com/photo-1502672260266-1c1e52409818?q=80&w=1974&auto=format&fit=crop"
    },
    {
      id: 3,
      name: "Two Bedroom Suite",
      price: "$95",
      description: "Our largest accommodation, perfect for families or groups. Features two bedrooms, two bathrooms, and a large living and dining area.",
      features: ["Free Wi-Fi", "Full Kitchen", "2 Bathrooms", "Dining Area", "Premium View"],
      img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074&auto=format&fit=crop"
    },
    {
      id: 4,
      name: "Deluxe Studio",
      price: "$55",
      description: "An upgraded studio experience with premium furnishings, a larger bed, and enhanced amenities for a touch of luxury.",
      features: ["Free Wi-Fi", "Kitchenette", "King Bed", "Work Desk", "Coffee Maker"],
      img: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?q=80&w=2071&auto=format&fit=crop"
    }
  ];

  const amenities = [
    { icon: <Wifi size={24} />, name: "High-Speed Wi-Fi" },
    { icon: <Coffee size={24} />, name: "Kitchen Facilities" },
    { icon: <Car size={24} />, name: "Secure Parking" },
    { icon: <Tv size={24} />, name: "Smart TVs" },
    { icon: <Wind size={24} />, name: "Air Conditioning" },
    { icon: <Shield size={24} />, name: "24/7 Security" },
  ];

  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <div className="bg-brand-ink text-white py-20 mb-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl font-bold mb-6"
          >
            Our Apartments
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 max-w-2xl mx-auto"
          >
            Find your perfect home away from home in Kigali.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Rooms List */}
        <div className="space-y-16 mb-24">
          {rooms.map((room, idx) => (
            <motion.div 
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-center`}
            >
              <div className="w-full lg:w-1/2">
                <div className="relative overflow-hidden rounded-3xl aspect-[4/3] shadow-lg">
                  <img 
                    src={room.img} 
                    alt={room.name} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              
              <div className="w-full lg:w-1/2 flex flex-col justify-center">
                <div className="mb-4">
                  <span className="text-brand-gold font-serif text-3xl font-bold">{room.price}</span>
                  <span className="text-gray-500"> / night</span>
                </div>
                <h2 className="font-serif text-4xl font-bold text-brand-ink mb-6">{room.name}</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  {room.description}
                </p>
                
                <div className="mb-8">
                  <h4 className="font-medium text-brand-ink mb-4 uppercase tracking-wider text-sm">Room Features</h4>
                  <ul className="grid grid-cols-2 gap-3">
                    {room.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-gold"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <Link 
                    to="/booking" 
                    className="inline-block bg-brand-ink hover:bg-brand-ink/90 text-white px-8 py-4 rounded-full font-medium transition-colors uppercase tracking-wider text-sm"
                  >
                    Book This Room
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* General Amenities */}
        <div className="bg-brand-bg rounded-3xl p-8 md:p-16 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-ink mb-12">Included in Every Stay</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {amenities.map((amenity, idx) => (
              <div key={idx} className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center text-brand-gold">
                  {amenity.icon}
                </div>
                <span className="font-medium text-brand-ink text-sm">{amenity.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
