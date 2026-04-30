/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  Menu as MenuIcon, 
  X, 
  Soup as BowlIcon, 
  Flame as GrillIcon, 
  Wheat as RiceIcon, 
  Beef as BurgerIcon,
  CheckCircle,
  Zap,
  Star,
  Instagram,
  Twitter,
  MessageCircle,
  ChevronRight,
  Quote
} from 'lucide-react';

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#about' },
    { name: 'Why Us', href: '#why-us' },
  ];

  return (
    <nav 
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-brand-black/95 backdrop-blur-md py-4 border-b border-brand-amber/10' : 'bg-transparent py-5 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <img 
            src="/logo.png" 
            alt="Meal Perfection" 
            className="h-10 md:h-12 w-auto"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <span className="font-display text-3xl font-normal tracking-wider text-brand-amber hidden">
            🔥 MEAL PERFECTION
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium opacity-80 hover:opacity-100 hover:text-brand-amber transition-all uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
          </div>
          <a 
            href="#order" 
            className="bg-brand-red text-white px-8 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-brand-red hover:-translate-y-0.5 transition-all shadow-lg shadow-brand-red/20"
          >
            Order Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-brand-cream"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-black border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-bold uppercase tracking-widest"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#order" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-brand-amber text-brand-black px-6 py-4 rounded-xl font-bold text-center uppercase tracking-wider"
              >
                Order Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background visual - CSS based */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#111] opacity-70"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-black via-brand-black to-transparent"></div>
        <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-brand-amber/10 blur-[120px] rounded-full"></div>
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-brand-red/10 blur-[100px] rounded-full text-brand-red"></div>
        <div className="absolute inset-0 bg-texture opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col lg:grid lg:grid-cols-2 items-center gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <h1 className="font-display text-7xl md:text-[110px] font-normal leading-[0.85] mb-6 uppercase tracking-tighter">
            Fresh Bowls.<br />
            Sizzling Grills.<br />
            <span className="text-brand-red">Pure Perfection.</span>
          </h1>
          <p className="text-lg md:text-xl text-brand-cream opacity-70 max-w-xl mb-10 leading-relaxed mx-auto lg:mx-0">
            Hot meals made fresh, served fast — because hunger won't wait. Experience the premium street food revolution in the heart of the city.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a 
              href="#menu" 
              className="bg-brand-red text-white hover:bg-brand-amber hover:text-brand-black px-10 py-5 rounded-full font-bold uppercase tracking-widest transition-all text-xs flex items-center justify-center gap-2 group"
            >
              Explore Our Menu
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#about" 
              className="border-1.5 border-brand-cream hover:border-brand-amber hover:text-brand-amber px-10 py-5 rounded-full font-bold uppercase tracking-widest transition-all text-xs flex items-center justify-center"
            >
              Watch Our Process
            </a>
          </div>
          
          <div className="flex flex-wrap gap-x-10 gap-y-6 mt-16 border-t border-white/10 pt-8 justify-center lg:justify-start">
            <div className="flex items-center gap-3 text-brand-amber font-bold text-xs uppercase tracking-widest">
              <Flame size={20} /> Made Fresh Daily
            </div>
            <div className="flex items-center gap-3 text-brand-amber font-bold text-xs uppercase tracking-widest">
              <Zap size={20} /> Under 10 Mins
            </div>
            <div className="flex items-center gap-3 text-brand-amber font-bold text-xs uppercase tracking-widest">
              <Star size={20} /> 500+ Happy Fans
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative w-full max-w-[450px] aspect-square flex items-center justify-center"
        >
          <div className="dish-base w-full">
            <div className="food-rice"></div>
            <div className="absolute w-[200px] h-[120px] bg-[#5c301e] top-[140px] left-[100px] -rotate-15 rounded-lg shadow-xl overflow-hidden">
               <div className="w-full h-full opacity-20" style={{ backgroundImage: 'linear-gradient(90deg, #000 20%, transparent 21%)', backgroundSize: '15px 100%' }}></div>
            </div>
            <div className="absolute w-[80px] h-[80px] bg-[#4a6741] rounded-full bottom-[80px] right-[100px] blur-[2px]"></div>
          </div>
          <div className="absolute top-[40px] right-[-20px] bg-brand-red px-6 py-3 font-display text-2xl rotate-12 shadow-2xl z-20 uppercase tracking-wider">
            Star Dish: Perfection Bowl
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  const badges = [
    { icon: <Flame className="text-brand-red" />, text: "Made Fresh Daily" },
    { icon: <Zap className="text-brand-amber" />, text: "Ready in Under 10 Mins" },
    { icon: <Star className="text-yellow-400" />, text: "500+ Happy Customers" },
  ];

  return (
    <div className="bg-brand-amber/5 border-y border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-center">
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {badges.map((badge, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="flex items-center justify-center gap-4 py-2"
            >
              <div className="p-2 bg-white/5 rounded-lg">
                {badge.icon}
              </div>
              <span className="text-xs font-black uppercase tracking-[0.2em]">{badge.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const MenuSection = () => {
  const categories = [
    {
      title: 'Bowls',
      description: 'Loaded bowls packed with flavor. Rice base, your choice of protein, fresh toppings.',
      icon: '🍜',
      color: 'bg-brand-amber'
    },
    {
      title: 'Grills',
      description: 'Chargrilled perfection. Chicken, beef, or fish — seasoned and cooked to order.',
      icon: '🔥',
      color: 'bg-brand-red'
    },
    {
      title: 'Rice Dishes',
      description: 'Fluffy, seasoned rice with rich stews, sauces, and sides.',
      icon: '🍚',
      color: 'bg-amber-700'
    },
    {
      title: 'Burgers',
      description: 'Thick, juicy patties. Fresh buns. Zero compromises.',
      icon: '🍔',
      color: 'bg-orange-500'
    }
  ];

  return (
    <section id="menu" className="relative overflow-hidden pt-12 pb-0">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h2 className="text-4xl md:text-6xl font-display font-normal uppercase italic text-brand-amber">The Menu</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-white/10 border-y border-white/10">
        {categories.map((cat, idx) => (
          <motion.div 
            key={cat.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group relative p-10 bg-brand-black hover:bg-brand-card transition-all duration-300"
          >
            <div className="text-3xl mb-4 group-hover:scale-110 transition-transform inline-block">
              {cat.icon}
            </div>
            <h3 className="text-2xl font-display font-normal mb-3 uppercase tracking-wider">{cat.title}</h3>
            <p className="text-brand-cream/60 text-sm leading-relaxed mb-6">
              {cat.description}
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-amber transition-colors">
              See Options →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const WhyUs = () => {
  const reasons = [
    { 
      title: "Always Fresh", 
      desc: "Every meal is made to order. No reheating, ever. Taste the difference of local ingredients.",
      icon: <CheckCircle className="text-green-400" />
    },
    { 
      title: "Blazing Fast", 
      desc: "Served hot in minutes. Perfect for your lunch break rush or that late-night dinner craving.",
      icon: <Zap className="text-brand-amber" />
    },
    { 
      title: "Priced Right", 
      desc: "Premium taste without the premium price tag. We believe great food should be accessible.",
      icon: <Star className="text-brand-red" />
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-white/5 rounded-[60px] mx-6">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <span className="text-brand-amber font-display font-black uppercase tracking-[0.3em] text-xs">Why Meal Perfection?</span>
        <h2 className="text-4xl md:text-5xl font-display font-black mt-4 mb-16 uppercase italic">Built Different</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {reasons.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 scale-110">
                {item.icon}
              </div>
              <h3 className="text-xl font-display font-black uppercase mb-3">{item.title}</h3>
              <p className="text-brand-cream/60 text-sm leading-relaxed max-w-xs">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeaturedBowl = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto rounded-[48px] bg-brand-amber p-12 lg:p-20 relative overflow-hidden flex flex-col lg:flex-row items-center gap-12">
        <div className="absolute inset-0 opacity-10 bg-texture"></div>
        <div className="z-10 flex-1 text-brand-black">
          <span className="inline-block bg-brand-black/10 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter mb-4">Chef's Selection</span>
          <h2 className="font-display text-4xl md:text-6xl font-black uppercase italic mb-6 leading-none tracking-tighter">Today's Star: The Perfection Bowl</h2>
          <p className="text-lg mb-8 opacity-80 leading-relaxed font-medium">
            A mountain of seasoned rice, your choice of grilled protein, crispy veggies, and our signature secret sauce. One bowl. Total satisfaction.
          </p>
          <a href="#" className="inline-flex bg-brand-black text-brand-cream px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:translate-y-[-2px] hover:shadow-2xl transition-all">
            Order This Now
          </a>
        </div>
        <div className="z-10 flex-1 w-full lg:w-auto h-[300px] lg:h-[400px] relative">
          <div className="absolute inset-0 bg-brand-black/20 rounded-3xl blur-3xl"></div>
          {/* CSS based dish visual */}
          <div className="relative w-full h-full bg-brand-black rounded-[32px] border border-brand-black/10 shadow-2xl flex items-center justify-center">
            <div className="w-64 h-64 border-4 border-brand-amber/20 rounded-full"></div>
            <div className="absolute bg-[#333] w-48 h-48 rounded-full shadow-inner">
               <div className="absolute top-1/4 left-1/4 w-20 h-20 bg-brand-amber rounded-full opacity-40 blur-xl animate-float"></div>
               <div className="absolute bottom-1/4 right-1/4 w-16 h-16 bg-brand-red rounded-full opacity-40 blur-xl animate-float" style={{ animationDelay: '1s' }}></div>
            </div>
            <div className="absolute bottom-6 px-4 py-2 bg-brand-amber text-brand-black rounded-lg font-black text-xs uppercase tracking-widest rotate-[-3deg]">
               Legendary Bowl
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      content: "The grilled chicken bowl is unreal. I order it every week! The sauce is just perfect.",
      author: "Amaka T.",
      rating: 5
    },
    {
      content: "Fastest lunch I've ever had. And the burger? Heavy, juicy, and incredible. 10/10.",
      author: "Chidi O.",
      rating: 5
    },
    {
      content: "Affordable and so, so good. Meal Perfection lives up to the name. Highly recommended.",
      author: "Fatima B.",
      rating: 5
    }
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-amber font-display font-black uppercase tracking-[0.3em] text-xs">Real People. Real Meals.</span>
          <h2 className="text-4xl md:text-5xl font-display font-black mt-4 uppercase italic">What they say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="bg-white/5 p-8 rounded-[32px] border border-white/5 relative group"
            >
              <div className="text-brand-amber/20 absolute top-6 right-8">
                <Quote size={48} fill="currentColor" />
              </div>
              <div className="flex gap-1 mb-6">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="#F5A623" color="#F5A623" />
                ))}
              </div>
              <p className="text-lg font-medium leading-relaxed mb-6 italic italic-small tracking-tight">
                "{rev.content}"
              </p>
              <div className="font-display font-black uppercase text-sm tracking-widest text-brand-amber">
                — {rev.author}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto text-center px-8 py-20 rounded-[60px] bg-gradient-to-br from-brand-amber to-brand-red relative overflow-hidden">
        <div className="absolute inset-0 bg-texture opacity-20"></div>
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="relative z-10"
        >
          <h2 className="font-display text-5xl md:text-7xl font-black uppercase italic mb-6 leading-[0.9] tracking-tighter">
            Hungry? <br className="md:hidden" /> Let's Fix That.
          </h2>
          <p className="text-lg md:text-xl font-medium mb-10 text-brand-black/80 max-w-2xl mx-auto">
            Fresh, fast, and made just for you. Order now and taste the difference that perfection makes.
          </p>
          <a href="#" className="inline-flex bg-brand-cream text-brand-black px-12 py-6 rounded-full font-black uppercase tracking-widest text-base hover:scale-105 transition-transform shadow-2xl">
            Place Your Order
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="pt-24 pb-0 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="mb-6 flex items-center gap-2">
              <img 
                src="/logo.png" 
                alt="Meal Perfection" 
                className="h-10 w-auto"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <span className="logo text-3xl font-display text-brand-amber hidden">
                🔥 MEAL PERFECTION
              </span>
            </a>
            <p className="text-brand-cream/50 max-w-xs leading-relaxed text-sm mb-8 font-medium">
              Premium street flavor meets lightning speed. We serve bold meals for bold people. Fresh daily. Always hot.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-amber hover:text-brand-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-red hover:text-white transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-amber hover:text-brand-black transition-all">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-display font-normal uppercase text-lg tracking-[0.2em] mb-8 text-brand-amber">Navigation</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest opacity-60">
              <li><a href="#menu" className="hover:text-brand-amber transition-colors">Menu</a></li>
              <li><a href="#about" className="hover:text-brand-amber transition-colors">Why us</a></li>
              <li><a href="#why-us" className="hover:text-brand-amber transition-colors">Story</a></li>
              <li><a href="#" className="hover:text-brand-amber transition-colors">Locations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-normal uppercase text-lg tracking-[0.2em] mb-8 text-brand-amber">Connect</h4>
            <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest text-brand-cream/50">
              <li>📍 Victoria Island, Lagos</li>
              <li>📞 +234 800 000 1234</li>
              <li>📧 hello@mealperfection.com</li>
            </ul>
          </div>
        </div>
        
        <div className="py-8 border-t border-white/5 text-[10px] uppercase font-bold tracking-widest text-brand-cream/30 flex justify-between">
          <div>© 2025 Meal Perfection — Fresh. Fast. Flawless.</div>
          <div className="hidden md:flex gap-6">
            <a href="#" className="hover:text-brand-amber">Privacy</a>
            <a href="#" className="hover:text-brand-amber">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-brand-black">
      <Nav />
      <main>
        <Hero />
        <SocialProof />
        <MenuSection />
        <WhyUs />
        <FeaturedBowl />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
