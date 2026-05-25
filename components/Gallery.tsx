'use client'

import { motion } from 'framer-motion'

const images = [
  '/images/g1.png',
  '/images/g2.png',
  '/images/g3.png',
  '/images/g4.png',
  '/images/g5.png',
  '/images/g6.png',
]

export default function Gallery() {
  return (
    <section className="section-padding bg-[#f8f6f1]">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <p className="uppercase tracking-[6px] text-orange-500">
            Gallery
          </p>

          <h2 className="text-6xl font-black text-[#111] mt-5">
            Luxury Interior
            <span className="gradient-text"> Showcase</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {images.map((img, i) => (
            <motion.div
              key={i}
              whileHover={{
                scale: 1.04,
                rotateY: 5,
                rotateX: -5,
              }}
              className="overflow-hidden rounded-[35px] shadow-2xl"
            >
              <img
                src={img}
                className="h-[500px] w-full object-cover hover:scale-110 transition duration-700"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}