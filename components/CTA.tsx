'use client'

import { motion } from 'framer-motion'

export default function CTA() {
  return (
    <section className="py-24 px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="max-w-5xl mx-auto bg-orange-500 rounded-[40px] p-16 text-center"
      >
        <h2 className="text-5xl font-bold text-black">
          Need Expert Carpenter?
        </h2>

        <button className="mt-8 px-8 py-4 bg-black text-white rounded-full">
          Contact Now
        </button>
      </motion.div>
    </section>
  )
}
