'use client'

import { motion } from 'framer-motion'

const brands = [
    'WoodCraft',
    'Luxury Living',
    'ModernSpace',
    'InteriorPro',
    'RoyalFurniture',
]

export default function Brands() {
    return (
        <section className="py-20 bg-[#111] overflow-hidden">

            <motion.div
                animate={{ x: ['0%', '-50%'] }}
                transition={{
                    repeat: Infinity,
                    duration: 20,
                    ease: 'linear'
                }}
                className="flex gap-20 whitespace-nowrap"
            >
                {[...brands, ...brands].map((item, i) => (
                    <h2
                        key={i}
                        className="text-6xl font-black text-white/10"
                    >
                        {item}
                    </h2>
                ))}
            </motion.div>
        </section>
    )
}