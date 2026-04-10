import { motion } from 'motion/react';

export default function About() {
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
            About Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 max-w-2xl mx-auto"
          >
            Discover the story behind Papa Guinness Hotel Apartment.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Story Section */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-square md:aspect-[4/3] lg:aspect-square shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1925&auto=format&fit=crop" 
                alt="Hotel Exterior" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-ink mb-6">Our Story</h2>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                Located in the serene and secure neighborhood of Kagarama, Kicukiro district, Papa Guinness Hotel Apartment was founded with a simple vision: to provide a comfortable, affordable, and welcoming home for visitors to Kigali.
              </p>
              <p>
                We understand that whether you are traveling for business, leisure, or relocating, having a space that feels like home is essential. That's why we've designed our apartments to offer the perfect blend of hotel-like amenities and the privacy of your own apartment.
              </p>
              <p>
                Our name reflects our commitment to excellence and hospitality. We pride ourselves on offering personalized service, ensuring that every guest feels valued and cared for during their stay in Rwanda's beautiful capital.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-brand-bg p-10 rounded-3xl"
          >
            <h3 className="font-serif text-3xl font-bold text-brand-ink mb-4">Our Mission</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              To provide exceptional, affordable, and comfortable accommodation in Kigali, delivering authentic Rwandan hospitality that exceeds our guests' expectations and makes them feel truly at home.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-brand-ink text-white p-10 rounded-3xl"
          >
            <h3 className="font-serif text-3xl font-bold text-brand-gold mb-4">Our Vision</h3>
            <p className="text-white/80 text-lg leading-relaxed">
              To be the preferred choice for serviced apartments in Kigali, recognized for our commitment to quality, comfort, and outstanding customer service.
            </p>
          </motion.div>
        </div>

        {/* Location Advantages */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl font-bold text-brand-ink mb-6">Why Kagarama?</h2>
          <p className="text-gray-600 text-lg mb-12">
            Our location in Kicukiro district offers the perfect balance of accessibility and tranquility.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
            {[
              "Quiet and secure residential neighborhood",
              "Easy access to Kigali International Airport",
              "Close to major shopping centers and supermarkets",
              "Proximity to excellent local and international restaurants",
              "Smooth commute to the Kigali City Center",
              "Beautiful views of Kigali's rolling hills"
            ].map((advantage, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-brand-gold/20 text-brand-gold flex items-center justify-center shrink-0 mt-1">
                  ✓
                </div>
                <p className="text-gray-700">{advantage}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
