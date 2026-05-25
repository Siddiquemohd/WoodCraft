'use client'

import { motion } from 'framer-motion'

const projects = [
    '/images/g1.png',
    '/images/g2.png',
    '/images/g3.png',
]

export default function Projects() {
    return (
        <section className="py-32 px-6 bg-[#0b0b0b]">

            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-20">
                    <p className="uppercase tracking-[6px] text-orange-400">
                        Latest Projects
                    </p>

                    <h2 className="text-6xl text-white font-black mt-5">
                        Our Premium
                        <span className="gradient-text"> Portfolio</span>
                    </h2>
                </div>

                <div className="grid lg:grid-cols-3 gap-10">

                    {projects.map((img, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.03 }}
                            className="relative rounded-[35px] overflow-hidden group"
                        >
                            <img
                                src={img}
                                className="h-[600px] object-cover w-full group-hover:scale-110 transition duration-700"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                            <div className="absolute bottom-10 left-10">
                                <h3 className="text-3xl text-orange-400 font-bold">
                                    Luxury Interior
                                </h3>

                                <p className="text-gray-300 mt-3">
                                    Modern premium wooden craftsmanship
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}