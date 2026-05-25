'use client'

import { motion } from 'framer-motion'

export default function AboutPage() {
  return (
    <main className="bg-[#f8f6f1] overflow-hidden">

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center px-6 overflow-hidden">

        {/* Background Image */}
        <img
          src="/images/about-banner.png"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Blur Effects */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-orange-500/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-400/20 blur-[140px] rounded-full" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="uppercase tracking-[6px] text-orange-400 mb-6"
          >
            About WoodCraft
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-8xl font-black text-white leading-tight"
          >
            Crafting Luxury
            <span className="gradient-text"> Wooden </span>
            Interiors
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-200 text-xl leading-10 mt-10 max-w-4xl mx-auto"
          >
            We create premium carpenter and interior solutions
            with elegant craftsmanship, modern aesthetics,
            and luxury finishing tailored for modern homes,
            offices, and commercial spaces.
          </motion.p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-32 px-6">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >

            <div className="absolute -top-10 -left-10 w-72 h-72 bg-orange-300/20 blur-[120px] rounded-full" />

            <img
              src="/images/about.png"
              className="relative z-10 rounded-[40px] h-[750px] object-cover w-full shadow-[0_20px_80px_rgba(0,0,0,0.15)]"
            />
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[6px] text-orange-500 mb-6">
              Our Story
            </p>

            <h2 className="text-6xl font-black text-[#111] leading-tight">
              Premium Carpenter &
              <span className="gradient-text"> Interior </span>
              Experts
            </h2>

            <p className="text-gray-600 text-xl leading-10 mt-10">
              WoodCraft is a premium carpenter and interior
              design studio specializing in modern woodwork,
              modular kitchens, wardrobes, luxury furniture,
              TV panels, office interiors, and customized
              wooden solutions.
            </p>

            <p className="text-gray-600 text-xl leading-10 mt-8">
              With years of experience and expert craftsmanship,
              we transform ordinary spaces into elegant luxury
              interiors using high-quality materials,
              modern techniques, and exceptional finishing.
            </p>

            {/* Features */}
            <div className="grid md:grid-cols-2 gap-6 mt-12">

              {[
                'Luxury Interior Designs',
                'Premium Wood Materials',
                'Modern Custom Furniture',
                'Professional Craftsmanship',
                'Affordable Luxury Solutions',
                'Timely Project Delivery'
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{
                    y: -5,
                    scale: 1.03
                  }}
                  className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-[25px] p-6 shadow-xl"
                >
                  <h3 className="text-lg font-semibold text-[#111]">
                    ✓ {item}
                  </h3>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 bg-white">

        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">

          {[
            { number: '15+', label: 'Years Experience' },
            { number: '500+', label: 'Completed Projects' },
            { number: '98%', label: 'Happy Clients' },
            { number: '24/7', label: 'Customer Support' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="text-center bg-[#f8f6f1] rounded-[35px] p-10 shadow-lg"
            >
              <h2 className="text-6xl font-black gradient-text">
                {item.number}
              </h2>

              <p className="text-gray-600 mt-5 text-xl">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="py-32 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-20">

            <p className="uppercase tracking-[6px] text-orange-500">
              Our Workspace
            </p>

            <h2 className="text-6xl font-black mt-5 text-[#111]">
              Craftsmanship In
              <span className="gradient-text"> Action</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {[
              '/images/g1.png',
              '/images/g2.png',
              '/images/g3.png',
              '/images/g4.jpg',
              '/images/about.png',
              '/images/process-bg.png',
            ].map((img, i) => (
              <motion.div
                key={i}
                whileHover={{
                  scale: 1.04,
                  rotateY: 5,
                  rotateX: -5
                }}
                className="overflow-hidden rounded-[35px] shadow-2xl"
              >
                <img
                  src={img}
                  className="h-[450px] w-full object-cover hover:scale-110 transition duration-700"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}