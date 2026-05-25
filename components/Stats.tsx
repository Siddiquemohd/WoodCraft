'use client'

import { motion } from 'framer-motion'

const stats = [
    { number: '500+', label: 'Projects Completed' },
    { number: '15+', label: 'Years Experience' },
    { number: '98%', label: 'Happy Clients' },
    { number: '24/7', label: 'Support Available' },
]

export default function Stats() {
    return (
        <section className="py-24 bg-[#121212]">
            <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 px-6">
                {stats.map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.2 }}
                        viewport={{ once: true }}
                        className="text-center"
                    >
                        <h2 className="text-6xl font-bold gradient-text">
                            {item.number}
                        </h2>

                        <p className="text-gray-400 mt-4 text-lg">
                            {item.label}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}