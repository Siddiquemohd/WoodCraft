'use client'

import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

const features = [
    'Premium Quality Wood',
    'Modern Interior Designs',
    'Affordable Luxury Pricing',
    'Professional Expert Team',
    'Fast & Timely Delivery',
    'Luxury Finishing & Polish'
]

export default function WhyChooseUs() {
    return (
        <section className="py-32 px-6 bg-[#f8f6f1] overflow-hidden">

            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

                {/* Image */}
                <motion.div
                    initial={{ opacity: 0, x: -80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="absolute -top-10 -left-10 w-72 h-72 bg-orange-200 rounded-full blur-[120px]" />

                    <motion.img
                        whileHover={{
                            scale: 1.03,
                            rotateY: 5,
                            rotateX: -5
                        }}
                        transition={{ duration: 0.5 }}
                        src="/images/about.png"
                        className="relative z-10 rounded-[40px] h-[700px] object-cover w-full shadow-[0_20px_80px_rgba(0,0,0,0.15)]"
                    />
                </motion.div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, x: 80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >

                    <p className="uppercase tracking-[6px] text-orange-500 mb-6">
                        Why Choose Us
                    </p>

                    <h2 className="text-6xl font-black leading-tight text-[#111]">
                        Premium
                        <span className="gradient-text"> WoodCraft </span>
                        Experience
                    </h2>

                    <p className="text-gray-600 mt-8 leading-10 text-xl">
                        We create elegant luxury interiors with modern
                        craftsmanship, premium materials, and beautiful
                        finishing that transforms your dream home into reality.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6 mt-12">

                        {features.map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{
                                    y: -8,
                                    scale: 1.03
                                }}
                                className="bg-white/70 backdrop-blur-xl border border-white/50 rounded-[25px] p-6 shadow-xl flex items-center gap-4"
                            >
                                <CheckCircle className="text-orange-500 w-7 h-7" />

                                <span className="text-lg font-semibold text-[#111]">
                                    {item}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}