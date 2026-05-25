'use client'

import { motion } from 'framer-motion'

const services = [
    {
        title: 'Luxury Furniture',
        image: '/images/g1.png',
        desc: 'Custom-crafted luxury furniture designed for elegant modern interiors.',
        details:
            'We create premium sofas, dining tables, beds, wardrobes, TV units, office furniture, and customized wooden solutions with exceptional finishing and durable materials.'
    },
    {
        title: 'Modular Kitchen',
        image: '/images/g2.png',
        desc: 'Modern modular kitchen solutions with smart storage and luxury aesthetics.',
        details:
            'Our modular kitchens are designed with elegant layouts, premium cabinets, soft-close fittings, high-quality wood materials, and beautiful modern finishes.'
    },
    {
        title: 'Wooden Interiors',
        image: '/images/g3.png',
        desc: 'Elegant wooden interiors for luxury homes and commercial spaces.',
        details:
            'We provide wall panels, ceiling designs, wooden partitions, office interiors, bedroom interiors, and custom decorative woodwork with modern craftsmanship.'
    },
    {
        title: 'Wardrobes & Storage',
        image: '/images/about.png',
        desc: 'Premium wardrobes and smart storage solutions for modern living.',
        details:
            'Luxury sliding wardrobes, walk-in closets, storage cabinets, and custom wardrobe systems crafted for maximum functionality and style.'
    },
    {
        title: 'Wooden Staircases',
        image: '/images/process-bg.png',
        desc: 'Beautiful staircase designs with premium finishing and durability.',
        details:
            'We design modern wooden staircases with elegant railings, luxury textures, and durable materials that elevate your home aesthetics.'
    },
    {
        title: 'Repair & Maintenance',
        image: '/images/g4.jpg',
        desc: 'Professional repair and maintenance services for wood furniture.',
        details:
            'Our team provides repair, polishing, restoration, maintenance, and refinishing services to keep your furniture looking elegant and new.'
    }
]

export default function ServicesPage() {
    return (
        <main className="bg-[#f8f6f1] overflow-hidden">

            {/* Hero Section */}
            <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden px-6">

                {/* Background */}
                <img
                    src="/images/services-banner.png"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/55" />

                {/* Glow Effects */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/20 blur-[120px] rounded-full" />
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-400/20 blur-[140px] rounded-full" />

                {/* Content */}
                <div className="relative z-10 text-center max-w-5xl mx-auto">

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="uppercase tracking-[6px] text-orange-400 mb-6"
                    >
                        Our Services
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="text-6xl md:text-8xl font-black text-white leading-tight"
                    >
                        Premium Carpenter &
                        <span className="gradient-text"> Interior </span>
                        Solutions
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-200 text-xl leading-10 mt-10"
                    >
                        We provide luxury carpenter services, premium interiors,
                        modular kitchens, wardrobes, furniture, and custom
                        woodwork solutions for modern homes and businesses.
                    </motion.p>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-32 px-6">

                <div className="max-w-7xl mx-auto space-y-32">

                    {services.map((item, i) => (

                        <div
                            key={i}
                            className={`grid lg:grid-cols-2 gap-20 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''
                                }`}
                        >

                            {/* Image */}
                            <motion.div
                                initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className={`${i % 2 !== 0 ? 'lg:order-2' : ''}`}
                            >

                                <motion.div
                                    whileHover={{
                                        scale: 1.03,
                                        rotateY: 5,
                                        rotateX: -5
                                    }}
                                    className="overflow-hidden rounded-[40px] shadow-[0_20px_80px_rgba(0,0,0,0.15)]"
                                >
                                    <img
                                        src={item.image}
                                        className="h-[700px] w-full object-cover hover:scale-110 transition duration-700"
                                    />
                                </motion.div>
                            </motion.div>

                            {/* Content */}
                            <motion.div
                                initial={{ opacity: 0, x: i % 2 === 0 ? 60 : -60 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >

                                <p className="uppercase tracking-[6px] text-orange-500 mb-5">
                                    Premium Service
                                </p>

                                <h2 className="text-5xl md:text-6xl font-black text-[#111] leading-tight">
                                    {item.title}
                                </h2>

                                <p className="text-gray-600 text-xl leading-10 mt-8">
                                    {item.desc}
                                </p>

                                <p className="text-gray-600 text-lg leading-9 mt-8">
                                    {item.details}
                                </p>

                                {/* Features */}
                                <div className="grid md:grid-cols-2 gap-5 mt-10">

                                    {[
                                        'Premium Quality',
                                        'Luxury Finishing',
                                        'Modern Designs',
                                        'Affordable Pricing'
                                    ].map((feature, index) => (
                                        <div
                                            key={index}
                                            className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-[20px] p-5 shadow-lg"
                                        >
                                            <h3 className="font-semibold text-[#111]">
                                                ✓ {feature}
                                            </h3>
                                        </div>
                                    ))}
                                </div>

                                <button className="mt-10 bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-full text-lg font-semibold hover:scale-105 transition-all shadow-[0_10px_40px_rgba(249,115,22,0.4)]">
                                    Get Free Consultation
                                </button>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 px-6 bg-white">

                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-6xl mx-auto bg-gradient-to-r from-orange-500 to-yellow-400 rounded-[50px] p-16 text-center shadow-[0_20px_80px_rgba(249,115,22,0.25)]"
                >

                    <h2 className="text-5xl md:text-7xl font-black text-white leading-tight">
                        Ready To Transform
                        <br />
                        Your Interior Space?
                    </h2>

                    <p className="text-white/90 text-xl mt-8 leading-9 max-w-3xl mx-auto">
                        Contact WoodCraft today for premium carpenter
                        services, luxury interiors, and modern custom
                        woodwork solutions tailored to your needs.
                    </p>

                    <button className="mt-12 bg-white text-orange-500 px-10 py-5 rounded-full text-xl font-bold hover:scale-110 transition-all shadow-xl">
                        Contact Us Today
                    </button>
                </motion.div>
            </section>
        </main>
    )
}