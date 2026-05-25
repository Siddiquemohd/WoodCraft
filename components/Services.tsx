'use client'

import { motion } from 'framer-motion'

const services = [
  {
    title: 'Luxury Furniture',
    desc: 'Modern premium furniture crafted with elegant wood finishing.',
    image: '/images/g2.png'
  },
  {
    title: 'Modular Kitchen',
    desc: 'Luxury modular kitchens with modern functionality.',
    image: '/images/g1.png'
  },
  {
    title: 'Wooden Staircase',
    desc: 'Premium staircase designs for luxury homes.',
    image: '/images/g4.jpg'
  },
]

export default function Services() {
  return (
    <section className="section-padding bg-white">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <p className="uppercase tracking-[6px] text-orange-500">
            Our Services
          </p>

          <h2 className="text-6xl font-black mt-4 text-[#111]">
            Premium Carpenter
            <span className="gradient-text"> Solutions</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">

          {services.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{
                y: -15,
                rotateX: 5,
                rotateY: -5,
              }}
              transition={{ duration: 0.4 }}
              className="glass rounded-[35px] overflow-hidden shadow-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  className="h-[350px] w-full object-cover hover:scale-110 transition duration-700"
                />
              </div>

              <div className="p-10">

                <h3 className="text-3xl font-bold text-[#111]">
                  {item.title}
                </h3>

                <p className="text-gray-600 mt-5 leading-8">
                  {item.desc}
                </p>

                <button className="mt-8 text-orange-500 font-semibold">
                  Learn More →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}