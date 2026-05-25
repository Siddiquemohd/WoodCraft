'use client'

import { motion } from 'framer-motion'

const projects = [
    {
        title: 'Luxury Living Room',
        category: 'Interior Design',
        image: '/images/g1.png',
        desc: 'Modern luxury living room with premium wood furniture and elegant finishing.'
    },
    {
        title: 'Modern Modular Kitchen',
        category: 'Kitchen Design',
        image: '/images/g2.png',
        desc: 'Elegant modular kitchen with smart storage and premium craftsmanship.'
    },
    {
        title: 'Wooden Staircase',
        category: 'Luxury Staircase',
        image: '/images/g3.png',
        desc: 'Premium wooden staircase with modern railings and elegant texture.'
    },
    {
        title: 'Office Interior',
        category: 'Commercial Space',
        image: '/images/g4.jpg',
        desc: 'Professional office interiors with luxury wood paneling and furniture.'
    },
    {
        title: 'Luxury Bedroom',
        category: 'Bedroom Interior',
        image: '/images/about.png',
        desc: 'Modern bedroom interiors crafted with premium wardrobes and TV panels.'
    },
    {
        title: 'Custom Furniture',
        category: 'Furniture Design',
        image: '/images/process-bg.png',
        desc: 'Customized premium furniture designed for luxury homes and offices.'
    },
]

export default function ProjectsPage() {
    return (
        <main className="bg-[#f8f6f1] overflow-hidden">

            {/* Hero Section */}
            <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden px-6">

                {/* Background */}
                <img
                    src="/images/projects-banner.png"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60" />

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
                        Our Projects
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="text-6xl md:text-8xl font-black text-white leading-tight"
                    >
                        Premium
                        <span className="gradient-text"> WoodCraft </span>
                        Portfolio
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-200 text-xl leading-10 mt-10"
                    >
                        Explore our luxury carpenter projects,
                        modern interiors, modular kitchens,
                        custom furniture, and premium wooden craftsmanship.
                    </motion.p>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="py-32 px-6">

                <div className="max-w-7xl mx-auto">

                    {/* Heading */}
                    <div className="text-center mb-24">

                        <p className="uppercase tracking-[6px] text-orange-500">
                            Featured Projects
                        </p>

                        <h2 className="text-6xl md:text-7xl font-black mt-5 text-[#111]">
                            Crafted With
                            <span className="gradient-text"> Perfection</span>
                        </h2>

                        <p className="text-gray-600 text-xl leading-9 mt-8 max-w-3xl mx-auto">
                            Every project is designed with premium craftsmanship,
                            elegant aesthetics, and luxury finishing tailored
                            for modern living spaces.
                        </p>
                    </div>

                    {/* Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

                        {projects.map((project, i) => (

                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 60 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{
                                    y: -15,
                                    rotateY: 5,
                                    rotateX: -5,
                                    scale: 1.02
                                }}
                                className="group relative overflow-hidden rounded-[40px] shadow-[0_20px_80px_rgba(0,0,0,0.12)] bg-white"
                            >

                                {/* Image */}
                                <div className="overflow-hidden relative">

                                    <img
                                        src={project.image}
                                        className="h-[500px] w-full object-cover group-hover:scale-110 transition duration-700"
                                    />

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                    {/* Category */}
                                    <div className="absolute top-6 left-6 bg-orange-500 text-white px-5 py-2 rounded-full text-sm font-semibold shadow-lg">
                                        {project.category}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-8">

                                    <h3 className="text-3xl font-black text-[#111]">
                                        {project.title}
                                    </h3>

                                    <p className="text-gray-600 mt-5 leading-8 text-lg">
                                        {project.desc}
                                    </p>

                                    <button className="mt-8 text-orange-500 font-semibold text-lg hover:translate-x-2 transition">
                                        View Details →
                                    </button>
                                </div>

                                {/* Glow Effect */}
                                <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-orange-300/20 blur-[100px] rounded-full" />
                            </motion.div>
                        ))}
                    </div>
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
                        Let’s Create Your
                        <br />
                        Dream Interior
                    </h2>

                    <p className="text-white/90 text-xl mt-8 leading-9 max-w-3xl mx-auto">
                        WoodCraft transforms homes and commercial spaces
                        with premium woodwork, luxury interiors,
                        and modern custom furniture solutions.
                    </p>

                    <button className="mt-12 bg-white text-orange-500 px-10 py-5 rounded-full text-xl font-bold hover:scale-110 transition-all shadow-xl">
                        Start Your Project
                    </button>
                </motion.div>
            </section>
        </main>
    )
}