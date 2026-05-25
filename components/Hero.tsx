'use client'

import { Canvas } from '@react-three/fiber'
import { Float, OrbitControls } from '@react-three/drei'
import { motion } from 'framer-motion'

function Box() {
  return (
    <Float speed={3} rotationIntensity={2}>
      <mesh rotation={[0.4, 0.2, 0]}>
        <boxGeometry args={[2.3, 2.3, 2.3]} />

        <meshStandardMaterial
          color="#d97706"
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>
    </Float>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="/videos/carpenter.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

      {/* Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/20 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-36 pb-20 min-h-screen flex items-center">

        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >

            <p className="uppercase tracking-[5px] text-orange-400 mb-5 text-sm md:text-base">
              Luxury Carpenter Studio
            </p>

            <h1 className="font-black leading-[1.05] text-white">

              <span className="block text-5xl sm:text-6xl md:text-7xl xl:text-8xl">
                Premium
              </span>

              <span className="block gradient-text text-5xl sm:text-6xl md:text-7xl xl:text-8xl">
                Woodwork
              </span>

              <span className="block text-5xl sm:text-6xl md:text-7xl xl:text-8xl">
                For Modern
              </span>

              <span className="block text-5xl sm:text-6xl md:text-7xl xl:text-8xl">
                Homes
              </span>

            </h1>

            <p className="mt-8 text-gray-200 text-base md:text-lg xl:text-xl leading-8 md:leading-10 max-w-2xl">
              Luxury interiors, modular kitchens, wardrobes,
              TV panels, office furniture, wooden staircases,
              and premium wood crafting with elegant finishing.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-5 mt-10">

              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 md:px-10 py-4 md:py-5 rounded-full text-base md:text-lg font-semibold shadow-[0_10px_40px_rgba(249,115,22,0.5)] hover:scale-105 transition-all">
                Explore Services
              </button>

              <button className="bg-white/10 backdrop-blur-xl border border-white/20 text-white px-8 md:px-10 py-4 md:py-5 rounded-full text-base md:text-lg hover:bg-white/20 transition-all">
                View Projects
              </button>

            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 mt-16 max-w-2xl">

              <div>
                <h3 className="text-4xl md:text-5xl font-black text-orange-400">
                  15+
                </h3>

                <p className="text-white/80 mt-2 text-sm md:text-base">
                  Years Experience
                </p>
              </div>

              <div>
                <h3 className="text-4xl md:text-5xl font-black text-orange-400">
                  500+
                </h3>

                <p className="text-white/80 mt-2 text-sm md:text-base">
                  Projects Completed
                </p>
              </div>

              <div>
                <h3 className="text-4xl md:text-5xl font-black text-orange-400">
                  98%
                </h3>

                <p className="text-white/80 mt-2 text-sm md:text-base">
                  Happy Clients
                </p>
              </div>

            </div>
          </motion.div>

          {/* RIGHT 3D */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="hidden lg:block h-[500px] xl:h-[650px]"
          >

            <Canvas camera={{ position: [0, 0, 6] }}>

              <ambientLight intensity={1.5} />

              <directionalLight
                position={[2, 2, 5]}
                intensity={2}
              />

              <Box />

              <OrbitControls
                enableZoom={false}
                autoRotate
                autoRotateSpeed={3}
              />

            </Canvas>
          </motion.div>
        </div>
      </div>
    </section>
  )
}