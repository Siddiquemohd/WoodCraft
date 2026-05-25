'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

const testimonials = [
    {
        name: 'Rahul Sharma',
        role: 'Home Owner',
        image: '/images/client1.jpg',
        bg: '/images/g1.png',
        review:
            'Amazing luxury finishing and outstanding work quality. Their craftsmanship completely transformed our living space.'
    },
    {
        name: 'Aman Khan',
        role: 'Interior Client',
        image: '/images/client1.jpg',
        bg: '/images/g2.png',
        review:
            'Their modular kitchen design transformed our home beautifully with premium finishing and elegant detailing.'
    },
    {
        name: 'Sneha Patel',
        role: 'Office Client',
        image: '/images/client1.jpg',
        bg: '/images/g3.png',
        review:
            'Professional team with premium craftsmanship, modern designs, and timely delivery. Highly recommended.'
    }
]

export default function Testimonials() {
    return (
        <section className="relative py-32 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <div className="text-center mb-24">

                    <p className="uppercase tracking-[6px] text-orange-500">
                        Testimonials
                    </p>

                    <h2 className="text-6xl md:text-7xl font-black mt-5 text-[#111] leading-tight">
                        What Our
                        <span className="gradient-text"> Clients </span>
                        Say
                    </h2>

                    <p className="text-gray-600 text-xl mt-8 max-w-3xl mx-auto leading-9">
                        Discover why our clients trust WoodCraft
                        for luxury interiors, premium furniture,
                        and modern wood craftsmanship.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid lg:grid-cols-3 gap-10">

                    {testimonials.map((item, i) => (

                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                            viewport={{ once: true }}
                            whileHover={{
                                y: -15,
                                rotateY: 4,
                                rotateX: -4,
                                scale: 1.02
                            }}
                            className="group relative overflow-hidden rounded-[40px] h-[520px] shadow-[0_20px_80px_rgba(0,0,0,0.12)]"
                        >

                            {/* Background Image */}
                            <img
                                src={item.bg}
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />

                            {/* Glass Effect */}
                            <div className="absolute inset-0 backdrop-blur-[2px]" />

                            {/* Content */}
                            <div className="relative z-10 h-full flex flex-col justify-between p-10">

                                {/* Top */}
                                <div>

                                    <div className="flex items-center justify-between">

                                        <div className="flex gap-1 text-orange-400 text-2xl">
                                            ★★★★★
                                        </div>

                                        <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center">
                                            <Quote className="text-white w-8 h-8" />
                                        </div>
                                    </div>

                                    <p className="text-white/90 mt-10 text-xl leading-10">
                                        "{item.review}"
                                    </p>
                                </div>

                                {/* Bottom */}
                                <div className="flex items-center gap-5">

                                    <img
                                        src={item.image}
                                        className="w-16 h-16 rounded-full object-cover border-2 border-white"
                                    />

                                    <div>
                                        <h3 className="text-2xl font-bold text-white">
                                            {item.name}
                                        </h3>

                                        <p className="text-orange-300 mt-1">
                                            {item.role}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}