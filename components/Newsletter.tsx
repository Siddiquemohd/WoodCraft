'use client'

import { motion } from 'framer-motion'

export default function Newsletter() {
    return (
        <section className="py-32 px-6 bg-black">

            <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-5xl mx-auto bg-gradient-to-r from-orange-500 to-yellow-500 rounded-[40px] p-16 text-center"
            >
                <h2 className="text-6xl font-black text-black">
                    Subscribe Newsletter
                </h2>

                <p className="text-black/70 mt-6 text-xl">
                    Get latest interior trends, offers, and premium updates.
                </p>

                <div className="flex flex-col md:flex-row gap-5 mt-10">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 px-8 py-5 rounded-full text-black outline-none"
                    />

                    <button className="bg-black text-white px-10 py-5 rounded-full hover:scale-105 transition">
                        Subscribe
                    </button>
                </div>
            </motion.div>
        </section>
    )
}