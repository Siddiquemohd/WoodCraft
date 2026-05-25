'use client'

import { motion } from 'framer-motion'

const process = [
    {
        step: '01',
        title: 'Consultation',
        desc: 'We understand your vision, style, and requirements.'
    },
    {
        step: '02',
        title: 'Design Planning',
        desc: 'Luxury 3D concepts and interior layouts are prepared.'
    },
    {
        step: '03',
        title: 'Crafting',
        desc: 'Premium wood crafting with elegant finishing.'
    },
    {
        step: '04',
        title: 'Installation',
        desc: 'Perfect installation with quality assurance.'
    }
]

export default function Process() {
    return (
        <section className="relative py-32 px-6 overflow-hidden">

            {/* Background Image */}
            <img
                src="/images/process-bg.png"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-white/30 to-white/60" />

            {/* Gradient Blur Effects */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-orange-300/30 blur-[120px] rounded-full" />
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-200/30 blur-[140px] rounded-full" />

            <div className="relative z-10 max-w-7xl mx-auto">

                {/* Heading */}
                <div className="text-center mb-24">

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="uppercase tracking-[6px] text-orange-500"
                    >
                        Work Process
                    </motion.p>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-7xl font-black mt-5 text-[#111]"
                    >
                        Simple &
                        <span className="gradient-text"> Professional</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-gray-600 text-xl mt-8 max-w-3xl mx-auto leading-9"
                    >
                        From consultation to installation, we ensure
                        premium craftsmanship and elegant modern interiors
                        with smooth professional execution.
                    </motion.p>
                </div>

                {/* Timeline */}
                <div className="relative">

                    {/* Line */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-orange-200 -translate-y-1/2 rounded-full" />

                    <div className="grid lg:grid-cols-4 gap-10">

                        {process.map((item, i) => (

                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 60 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.2 }}
                                viewport={{ once: true }}
                                whileHover={{
                                    y: -15,
                                    rotateY: 6,
                                    rotateX: -6,
                                    scale: 1.03
                                }}
                                className="relative group"
                            >

                                {/* Glass Card */}
                                <div className="relative bg-white/60 backdrop-blur-2xl border border-white/40 rounded-[40px] p-10 shadow-[0_20px_80px_rgba(0,0,0,0.08)] overflow-hidden">

                                    {/* Background Number */}
                                    <div className="absolute top-0 right-5 text-[150px] font-black text-orange-100 group-hover:text-orange-200 transition duration-500">
                                        {item.step}
                                    </div>

                                    {/* Icon Circle */}
                                    <div className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-br from-orange-500 to-yellow-400 text-white flex items-center justify-center text-3xl font-black shadow-[0_10px_40px_rgba(249,115,22,0.4)]">
                                        {item.step}
                                    </div>

                                    {/* Content */}
                                    <div className="relative z-10">

                                        <h3 className="text-3xl font-bold mt-10 text-[#111]">
                                            {item.title}
                                        </h3>

                                        <p className="text-gray-600 mt-6 leading-9 text-lg">
                                            {item.desc}
                                        </p>
                                    </div>

                                    {/* Glow Effect */}
                                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-orange-300/20 blur-[80px] rounded-full" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}