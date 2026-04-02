import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, MapPin, Star, Instagram, Phone, ChevronRight, ArrowRight, Facebook, Twitter, MessageCircle } from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Collections', href: '#collections' },
    { name: 'Quality Heritage', href: '#quality' },
    { name: 'Our Store', href: '#store' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-obsidian text-white font-sans selection:bg-accent selection:text-black">

      {/* Navigation */}
      <nav className={`fixed w-full z-[100] transition-all duration-500 px-6 md:px-12 py-4 flex justify-between items-center ${isScrolled ? 'bg-obsidian/80 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'}`}>
        <div className="flex flex-col">
          <span className="text-2xl md:text-3xl font-black tracking-[0.2em] text-white leading-none">STARBOYZ</span>
          <span className="text-[10px] tracking-[0.4em] text-accent uppercase mt-1">Krishnagiri</span>
        </div>

        <div className="hidden md:flex gap-10 text-[11px] uppercase tracking-[0.3em] font-medium">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-accent transition-colors duration-300">
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <div className="relative group cursor-pointer">
            <ShoppingBag className="w-5 h-5 hover:text-accent transition-colors" />
            <span className="absolute -top-2 -right-2 bg-accent text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </div>
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[110] bg-obsidian flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-16">
              <span className="text-2xl font-black tracking-[0.2em]">STARBOYZ</span>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="w-8 h-8 text-accent" />
              </button>
            </div>
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-3xl font-serif italic hover:text-accent transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="mt-auto pt-8 border-t border-white/10">
              <div className="social-wrapper">
                <li className="icon facebook">
                  <span className="tooltip">Facebook</span>
                  <span><Facebook className="w-5 h-5" /></span>
                </li>
                <li className="icon instagram">
                  <span className="tooltip">Instagram</span>
                  <span><Instagram className="w-5 h-5" /></span>
                </li>
                <li className="icon whatsapp">
                  <span className="tooltip">WhatsApp</span>
                  <span><MessageCircle className="w-5 h-5" /></span>
                </li>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Cinematic Background */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://linenwear.com/cdn/shop/articles/Shop_Premium_Linen_Clothing_for_Men_Online_at_Linenwear_a67b083f-a6c0-4193-9cdf-4ebe8e9fa15d.jpg?v=1758012245"
            alt="Starboyz Premium Fashion"
            className="w-full h-full object-cover opacity-85"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/20 via-obsidian/10 to-obsidian"></div>
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-4xl flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-32"
          >
            <button className="btn-expert">
              <div className="dots_border"></div>
              <svg
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                className="sparkle"
              >
                <path
                  d="M12 2L14.5 9L22 11.5L14.5 14L12 21L9.5 14L2 11.5L9.5 9L12 2Z"
                  className="path"
                ></path>
                <path
                  d="M12 2L14.5 9L22 11.5L14.5 14L12 21L9.5 14L2 11.5L9.5 9L12 2Z"
                  className="path"
                ></path>
                <path
                  d="M12 2L14.5 9L22 11.5L14.5 14L12 21L9.5 14L2 11.5L9.5 9L12 2Z"
                  className="path"
                ></path>
              </svg>
              <span className="text_button">Talk to a Style Expert</span>
            </button>
          </motion.div>
        </div>

        {/* Logo Strip at bottom of Hero */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-12 left-0 w-full px-6 md:px-12 flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-4 opacity-70 grayscale hover:grayscale-0 transition-all duration-500"
        >
          <span className="text-shine text-sm font-bold tracking-[0.3em]">RAYMOND</span>
          <span className="text-shine text-sm font-bold tracking-[0.3em]">ARMANI</span>
          <span className="text-shine text-sm font-bold tracking-[0.3em]">GUCCI</span>
          <span className="text-shine text-sm font-bold tracking-[0.3em]">PRADA</span>
          <span className="text-shine text-sm font-bold tracking-[0.3em]">ZARA</span>
        </motion.div>
      </section>

      {/* Value Proposition */}
      <section id="quality" className="py-32 px-6 md:px-24 bg-obsidian relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20 relative z-10">
          {[
            {
              title: "Premium Fabrics",
              desc: "We source only the finest materials, ensuring that every garment feels as good as it looks.",
              icon: <Star className="w-6 h-6" />
            },
            {
              title: "Bespoke Tailoring",
              desc: "Our expert tailors focus on the perfect fit, complementing your unique silhouette and style.",
              icon: <ChevronRight className="w-6 h-6" />
            },
            {
              title: "Krishnagiri Heritage",
              desc: "A local legend known for quality. We bring the best of global trends to our hometown.",
              icon: <MapPin className="w-6 h-6" />
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="group"
            >
              <div className="text-accent mb-8 group-hover:scale-110 transition-transform duration-500 inline-block">
                {item.icon}
              </div>
              <h3 className="text-2xl font-serif mb-6 group-hover:text-accent transition-colors duration-300">{item.title}</h3>
              <p className="text-gray-400 font-light leading-relaxed text-lg">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Collection */}
      <section id="collections" className="py-32 bg-stone/5">
        <div className="px-6 md:px-12 mb-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div>
            <p className="text-accent text-xs uppercase tracking-[0.4em] mb-4">New Arrivals</p>
            <h2 className="text-4xl md:text-6xl font-serif">Curated Essentials</h2>
          </div>
          <button className="group flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-gray-400 hover:text-white transition-colors">
            View All Collections <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="flex gap-8 overflow-x-auto px-6 md:px-12 no-scrollbar pb-12">
          {[
            { name: "Oxford Classic", price: "₹1,899", img: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=800" },
            { name: "Midnight Blazer", price: "₹4,499", img: "https://images.unsplash.com/photo-1594932224828-b4b057b7d6ee?auto=format&fit=crop&q=80&w=800" },
            { name: "Signature Denim", price: "₹2,299", img: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800" },
            { name: "Linen Summer", price: "₹1,699", img: "https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=800" },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.95 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="min-w-[320px] md:min-w-[450px] group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[3/4] bg-stone/10">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-obsidian/30 group-hover:bg-transparent transition-colors duration-500"></div>
                <div className="absolute bottom-0 left-0 w-full p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-obsidian/80 to-transparent">
                  <button className="w-full py-4 bg-white text-black text-[10px] uppercase font-bold tracking-widest">Quick View</button>
                </div>
              </div>
              <div className="mt-8 flex justify-between items-start">
                <div>
                  <h4 className="text-lg tracking-wide uppercase font-light">{item.name}</h4>
                  <p className="text-accent text-sm mt-2 font-medium">{item.price}</p>
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3 h-3 fill-accent text-accent" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Aesthetic Quote Section */}
      <section className="py-40 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-35">
          <img
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2000"
            alt="Fabric texture"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.div
            whileInView={{ opacity: 1 }}
            initial={{ opacity: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
          >
            <span className="text-accent text-5xl font-serif mb-8 block">"</span>
            <h2 className="text-3xl md:text-5xl font-serif italic font-light leading-relaxed mb-8">
              Style is a way to say who you are without having to speak.
            </h2>
            <div className="w-12 h-[1px] bg-accent mx-auto mb-8"></div>
            <p className="text-xs uppercase tracking-[0.4em] text-gray-500">The Starboyz Philosophy</p>
          </motion.div>
        </div>
      </section>

      {/* Store Location / Contact */}
      <section id="store" className="py-32 px-6 md:px-12 bg-obsidian">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -50 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <p className="text-accent text-xs uppercase tracking-[0.4em] mb-6">Visit Us</p>
            <h2 className="text-4xl md:text-6xl font-serif mb-10 leading-tight">Flagship Store <br />in Krishnagiri</h2>
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="text-lg font-medium mb-2">Location</h4>
                  <p className="text-gray-400 font-light leading-relaxed">
                    123, Krishnagiri Main Road,<br />
                    Opposite City Center Mall,<br />
                    Krishnagiri, Tamil Nadu 635001
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="text-lg font-medium mb-2">Contact</h4>
                  <p className="text-gray-400 font-light leading-relaxed">
                    +91 98765 43210<br />
                    hello@starboyz.com
                  </p>
                </div>
              </div>

              <div className="pt-6">
                <p className="text-xs uppercase tracking-[0.3em] text-gray-500 mb-4">Connect with us</p>
                <div className="social-wrapper !h-auto">
                  <li className="icon facebook">
                    <span className="tooltip">Facebook</span>
                    <span><Facebook className="w-5 h-5" /></span>
                  </li>
                  <li className="icon instagram">
                    <span className="tooltip">Instagram</span>
                    <span><Instagram className="w-5 h-5" /></span>
                  </li>
                  <li className="icon whatsapp">
                    <span className="tooltip">WhatsApp</span>
                    <span><MessageCircle className="w-5 h-5" /></span>
                  </li>
                </div>
              </div>
            </div>
            <button className="mt-12 px-10 py-4 bg-transparent border border-accent text-accent text-[10px] uppercase font-bold tracking-widest hover:bg-accent hover:text-black transition-all duration-500">
              Get Directions
            </button>
          </motion.div>

          <motion.div
            whileInView={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.9 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative h-[600px] w-full rounded-sm overflow-hidden group"
          >
            <img
              src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=1000"
              alt="Starboyz Store Interior"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-stone/10 mix-blend-overlay"></div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black pt-32 pb-12 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-32">
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-5xl font-black tracking-tighter mb-8 text-white">STARBOYZ</h2>
              <p className="text-gray-500 max-w-sm font-light leading-loose text-lg">
                Setting the standard for men's fashion in Krishnagiri.
                Quality is not just an act, it is a habit.
              </p>
              <div className="social-wrapper mt-10">
                <li className="icon facebook">
                  <span className="tooltip">Facebook</span>
                  <span><Facebook className="w-5 h-5" /></span>
                </li>
                <li className="icon instagram">
                  <span className="tooltip">Instagram</span>
                  <span><Instagram className="w-5 h-5" /></span>
                </li>
                <li className="icon whatsapp">
                  <span className="tooltip">WhatsApp</span>
                  <span><MessageCircle className="w-5 h-5" /></span>
                </li>
              </div>
            </div>

            <div>
              <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] mb-10 font-bold">Quick Links</h4>
              <ul className="space-y-6 text-gray-500 text-sm uppercase tracking-widest font-light">
                <li><a href="#" className="hover:text-white transition-colors">The Collection</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Store Locator</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-accent text-[10px] uppercase tracking-[0.4em] mb-10 font-bold">Newsletter</h4>
              <p className="text-gray-500 text-sm mb-6 font-light">Subscribe to receive updates on new collections.</p>
              <div className="flex border-b border-white/20 pb-2">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="bg-transparent border-none outline-none text-sm w-full py-2 placeholder:text-gray-700"
                />
                <button className="text-accent hover:text-white transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
            <div className="text-[10px] text-gray-600 tracking-[0.3em] uppercase">
              © {new Date().getFullYear()} STARBOYZ MENSWEAR. ALL RIGHTS RESERVED.
            </div>
            <div className="flex gap-8 text-[10px] text-gray-600 tracking-[0.3em] uppercase">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
