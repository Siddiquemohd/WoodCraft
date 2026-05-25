'use client'

import { motion } from 'framer-motion'

const images = [
    '/images/g1.png',
    '/images/g2.png',
    '/images/g3.png',
    '/images/g4.png',
]

export default function InstagramGallery() {
    return (
        <section className="py-32 px-6 bg-[#0b0b0b]">

            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-20">
                    <p className="uppercase tracking-[6px] text-orange-400">
                        Instagram
                    </p>

                    <h2 className="text-6xl text-white font-black mt-5">
                        Follow Our
                        <span className="gradient-text"> Gallery</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                    {images.map((img, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="overflow-hidden rounded-[30px]"
                        >
                            <img
                                src={img}
                                className="h-[350px] w-full object-cover hover:scale-110 transition duration-700"
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}