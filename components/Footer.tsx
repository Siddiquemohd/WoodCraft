import Link from 'next/link'
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube
} from 'react-icons/fa'

export default function Footer() {

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ]

  const services = [
    'Modular Kitchen',
    'Luxury Furniture',
    'Wood Interiors',
    'Office Design',
    'Custom Furniture',
  ]

  return (
    <footer className="bg-[#111] text-white relative overflow-hidden">

      {/* Top Gradient */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-16">

          {/* Logo & About */}
          <div>

            <h2 className="text-5xl font-black gradient-text">
              WoodCraft
            </h2>

            <p className="text-gray-400 mt-8 leading-8 text-lg">
              Premium carpenter and interior solutions
              crafted with luxury design, modern aesthetics,
              and high-quality finishing.
            </p>

            {/* Social Icons */}
            <div className="flex gap-5 mt-8">

              {[FaFacebookF, FaInstagram, FaTwitter, FaYoutube].map((Icon, i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-orange-500 hover:border-orange-500 transition-all cursor-pointer"
                >
                  <Icon />
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-2xl font-bold mb-8">
              Quick Links
            </h3>

            <div className="flex flex-col gap-5">

              {quickLinks.map((item, i) => (
                <Link
                  key={i}
                  href={item.path}
                  className="text-gray-400 hover:text-orange-400 transition-all hover:translate-x-2"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>

            <h3 className="text-2xl font-bold mb-8">
              Services
            </h3>

            <div className="flex flex-col gap-5">

              {services.map((item, i) => (
                <p
                  key={i}
                  className="text-gray-400 hover:text-orange-400 transition cursor-pointer"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>

            <h3 className="text-2xl font-bold mb-8">
              Contact Info
            </h3>

            <div className="space-y-6 text-gray-400">

              <p>
                📍 Mumbai, Maharashtra, India
              </p>

              <p>
                📞 +91 98765 43210
              </p>

              <p>
                ✉️ info@woodcraft.com
              </p>

              <p>
                🕒 Mon - Sat : 9:00 AM - 7:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-20 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">

          <p className="text-gray-500 text-center md:text-left">
            © 2026 WoodCraft Carpenter Services. All rights reserved.
          </p>

          <div className="flex gap-8 text-gray-500">

            <Link href="/">
              Privacy Policy
            </Link>

            <Link href="/">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}