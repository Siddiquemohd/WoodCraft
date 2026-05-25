'use client'

import { motion } from 'framer-motion'

export default function VideoSection() {
    return (
        <section className="py-32 px-6 bg-[#f8f6f1] overflow-hidden">

            <div className="max-w-7xl mx-auto">

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative overflow-hidden rounded-[50px] shadow-[0_30px_120px_rgba(0,0,0,0.18)]"
                >

                    {/* Background Video */}
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        className="w-full h-[500px] md:h-[650px] lg:h-[750px] object-cover"
                    >
                        <source
                            src="/videos/carpenter.mp4"
                            type="video/mp4"
                        />
                    </video>

                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-black/30" />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/30 to-transparent" />

                    {/* Glow Effects */}
                    <div className="absolute top-20 left-20 w-72 h-72 bg-orange-500/20 blur-[120px] rounded-full" />

                    {/* Content */}
                    <div className="absolute inset-0 flex items-center justify-center text-center px-6">

                        <div className="max-w-5xl">

                            <motion.p
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                viewport={{ once: true }}
                                className="uppercase tracking-[6px] text-orange-300 mb-6 text-sm md:text-base"
                            >
                                Luxury Craftsmanship
                            </motion.p>

                            <motion.h2
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                viewport={{ once: true }}
                                className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-tight text-white"
                            >
                                Bringing Modern
                                <span className="text-orange-400">
                                    {' '}Woodwork{' '}
                                </span>
                                To Life
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                viewport={{ once: true }}
                                className="text-gray-200 mt-8 text-base md:text-xl lg:text-2xl leading-8 md:leading-10 max-w-4xl mx-auto"
                            >
                                Luxury interiors crafted with modern aesthetics,
                                elegant design, and premium quality finishing
                                for homes, offices, and commercial spaces.
                            </motion.p>

                            {/* Buttons */}
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 }}
                                viewport={{ once: true }}
                                className="flex flex-wrap items-center justify-center gap-6 mt-12"
                            >

                                <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 md:px-10 py-4 md:py-5 rounded-full text-base md:text-lg font-semibold shadow-[0_15px_40px_rgba(249,115,22,0.45)] hover:scale-105 transition-all">
                                    Explore Portfolio
                                </button>

                                <button className="bg-white/10 backdrop-blur-xl border border-white/20 text-white px-8 md:px-10 py-4 md:py-5 rounded-full text-base md:text-lg hover:bg-white/20 transition-all">
                                    Contact Us
                                </button>

                            </motion.div>

                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}