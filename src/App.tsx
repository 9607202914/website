import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Cpu, 
  Globe, 
  BarChart3, 
  Menu, 
  X, 
  ArrowRight,
  Linkedin,
  Twitter,
  Facebook,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';

const TopHeader = () => (
  <div className="bg-brand-primary text-white py-3 px-6 hidden md:block border-b border-white/5">
    <div className="max-w-7xl mx-auto flex justify-between items-center text-xs font-semibold tracking-wide">
      <div className="flex items-center gap-8">
        <a href="tel:+917020115356" className="flex items-center gap-2 hover:text-brand-accent transition-colors">
          <Phone size={14} className="text-brand-accent" /> +91 7020115356
        </a>
        <a href="mailto:info@aiacumetech.com" className="flex items-center gap-2 hover:text-brand-accent transition-colors">
          <Mail size={14} className="text-brand-accent" /> info@aiacumetech.com
        </a>
      </div>
      <div className="flex items-center gap-2">
        <MapPin size={14} className="text-brand-accent" /> Pune, Maharashtra, India
      </div>
    </div>
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`sticky top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-3' : 'bg-white py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-primary rounded flex items-center justify-center group-hover:bg-brand-accent transition-colors">
            <Cpu className="text-white" size={22} />
          </div>
          <span className="text-2xl font-display font-bold tracking-tight text-brand-primary">
            AI Acume <span className="text-brand-accent">Tech</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-brand-accent hover:bg-blue-700 text-white px-7 py-3 rounded font-bold text-sm transition-all shadow-lg shadow-blue-200"
          >
            Consult Our Experts
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-brand-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white border-b border-gray-100 overflow-hidden md:hidden shadow-xl"
          >
            <div className="flex flex-col p-8 gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-bold text-gray-800 hover:text-brand-accent"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setIsOpen(false)}
                className="bg-brand-accent text-white px-6 py-4 rounded text-center font-bold"
              >
                Consult Our Experts
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative min-h-[80vh] flex items-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1920" 
        alt="AI Neural Network" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 hero-overlay" />
    </div>
    
    <div className="max-w-7xl mx-auto px-6 relative z-10 py-24">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-accent/20 border border-brand-accent/30 text-brand-accent text-xs font-bold uppercase tracking-widest mb-8">
          <span className="w-2 h-2 bg-brand-accent rounded-full animate-pulse" />
          Leading AI Transformation
        </div>
        <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-[1.1] mb-8">
          Innovating the <br />
          <span className="text-brand-accent">Future with AI</span>
        </h1>
        <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
          AI Acume Tech empowers global enterprises with sophisticated artificial intelligence, robust web architectures, and predictive analytics designed for the next generation of business.
        </p>
        <div className="flex flex-wrap gap-5">
          <a 
            href="#services" 
            className="bg-brand-accent hover:bg-blue-700 text-white px-10 py-5 rounded font-bold flex items-center gap-3 transition-all shadow-xl shadow-blue-900/20"
          >
            Explore Solutions <ArrowRight size={20} />
          </a>
          <a 
            href="#contact" 
            className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white px-10 py-5 rounded font-bold transition-all"
          >
            Contact Sales
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="section-padding bg-white">
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative"
      >
        <img 
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
          alt="Professional Tech Team" 
          className="rounded-2xl shadow-2xl w-full h-auto"
          referrerPolicy="no-referrer"
        />
        <div className="absolute -bottom-10 -right-10 bg-brand-primary p-10 rounded-2xl shadow-2xl hidden xl:block border border-white/10">
          <p className="text-5xl font-display font-bold text-brand-accent mb-2">15+</p>
          <p className="text-white text-sm font-bold uppercase tracking-widest">Global Awards</p>
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-brand-accent font-bold uppercase tracking-[0.2em] text-sm mb-6">About AI Acume Tech</h2>
        <h3 className="text-4xl md:text-5xl font-display font-bold text-brand-primary mb-8 leading-tight">Driving Excellence Through Intelligent Innovation</h3>
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          Headquartered in Pune, India, AI Acume Tech is a premier technology firm dedicated to solving complex business challenges through artificial intelligence. We combine deep industry expertise with cutting-edge technical capabilities.
        </p>
        <div className="space-y-5 mb-10">
          {[
            "Custom AI & Machine Learning Architectures",
            "Scalable Enterprise Web Applications",
            "Advanced Big Data Analytics & Visualization",
            "Strategic IT Consulting & Digital Roadmap"
          ].map((item) => (
            <div key={item} className="flex items-center gap-4">
              <CheckCircle2 className="text-brand-accent" size={24} />
              <span className="font-semibold text-brand-primary">{item}</span>
            </div>
          ))}
        </div>
        <a 
          href="#contact" 
          className="inline-flex items-center gap-3 text-brand-accent font-bold group"
        >
          Discover Our Story <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </motion.div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    {
      title: 'AI Development',
      description: 'Harness the power of deep learning and neural networks. We develop bespoke AI models that automate workflows and predict market trends with high precision.',
      image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&q=80&w=800',
      icon: <Cpu size={24} />
    },
    {
      title: 'Web Development',
      description: 'We engineer high-performance, secure, and responsive web platforms. From SaaS products to enterprise portals, we build for scale and speed.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
      icon: <Globe size={24} />
    },
    {
      title: 'Data Analytics',
      description: 'Turn raw data into strategic intelligence. Our analytics dashboards provide real-time insights, helping you make informed decisions that drive growth.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
      icon: <BarChart3 size={24} />
    }
  ];

  return (
    <section id="services" className="section-padding bg-brand-muted">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-brand-accent font-bold uppercase tracking-[0.2em] text-sm mb-6">Our Core Services</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-brand-primary">Empowering Your Digital Evolution</h3>
        </div>
        
        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden card-shadow border border-gray-100 group hover:-translate-y-2 transition-all duration-500"
            >
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-brand-accent text-white p-3 rounded-xl shadow-lg">
                  {service.icon}
                </div>
              </div>
              <div className="p-10">
                <h4 className="text-2xl font-bold text-brand-primary mb-5">{service.title}</h4>
                <p className="text-gray-600 leading-relaxed mb-8">
                  {service.description}
                </p>
                <a href="#contact" className="inline-flex items-center gap-2 text-sm font-bold text-brand-accent hover:gap-3 transition-all">
                  Request Consultation <ChevronRight size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="section-padding bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-brand-accent font-bold uppercase tracking-[0.2em] text-sm mb-6">Get In Touch</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-brand-primary mb-10 leading-tight">Let's Discuss Your Next Innovation</h3>
          
          <div className="space-y-10 mb-12">
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0 border border-blue-100">
                <Phone className="text-brand-accent" size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-2">Direct Line</p>
                <a href="tel:+917020115356" className="text-xl font-bold text-brand-primary hover:text-brand-accent transition-colors">
                  +91 7020115356
                </a>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0 border border-blue-100">
                <Mail className="text-brand-accent" size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-2">Email Support</p>
                <a href="mailto:info@aiacumetech.com" className="text-xl font-bold text-brand-primary hover:text-brand-accent transition-colors">
                  info@aiacumetech.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0 border border-blue-100">
                <MapPin className="text-brand-accent" size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-2">Global HQ</p>
                <p className="text-xl font-bold text-brand-primary">
                  Pune, Maharashtra, India
                </p>
              </div>
            </div>
          </div>
          
          <div className="rounded-2xl overflow-hidden h-64 shadow-xl border border-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" 
              alt="Professional Office Building" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-brand-muted p-10 md:p-14 rounded-[2.5rem] border border-gray-200 shadow-sm"
        >
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-white border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/5 transition-all"
                />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@company.com"
                  className="w-full bg-white border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/5 transition-all"
                />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-700 ml-1">Service Interest</label>
              <select className="w-full bg-white border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/5 transition-all appearance-none">
                <option>AI & Machine Learning</option>
                <option>Enterprise Web Solutions</option>
                <option>Data Analytics & BI</option>
                <option>Other Services</option>
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-700 ml-1">Message</label>
              <textarea 
                rows={5}
                placeholder="How can we help your business grow?"
                className="w-full bg-white border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/5 transition-all resize-none"
              ></textarea>
            </div>
            <button className="w-full bg-brand-accent hover:bg-blue-700 text-white font-bold py-5 rounded-xl transition-all shadow-xl shadow-blue-200 text-lg">
              Send Inquiry
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-brand-primary text-white pt-24 pb-12">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-16 mb-20">
        <div className="col-span-1 md:col-span-1">
          <a href="#" className="flex items-center gap-2 mb-8">
            <div className="w-9 h-9 bg-brand-accent rounded flex items-center justify-center">
              <Cpu className="text-white" size={20} />
            </div>
            <span className="text-2xl font-display font-bold tracking-tight">
              AI Acume <span className="text-brand-accent">Tech</span>
            </span>
          </a>
          <p className="text-gray-400 text-sm leading-relaxed mb-10">
            A global leader in artificial intelligence and digital transformation. We engineer intelligent solutions that redefine industry standards.
          </p>
          <div className="flex gap-5">
            <a href="#" className="w-11 h-11 bg-white/5 rounded-xl flex items-center justify-center hover:bg-brand-accent transition-all border border-white/10">
              <Linkedin size={20} />
            </a>
            <a href="#" className="w-11 h-11 bg-white/5 rounded-xl flex items-center justify-center hover:bg-brand-accent transition-all border border-white/10">
              <Twitter size={20} />
            </a>
            <a href="#" className="w-11 h-11 bg-white/5 rounded-xl flex items-center justify-center hover:bg-brand-accent transition-all border border-white/10">
              <Facebook size={20} />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-8">Navigation</h4>
          <ul className="space-y-5 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-white transition-colors">About Company</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Our Expertise</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8">Expertise</h4>
          <ul className="space-y-5 text-gray-400 text-sm">
            <li><a href="#services" className="hover:text-white transition-colors">AI Development</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Web Engineering</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Data Intelligence</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Cloud Strategy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8">Contact Details</h4>
          <ul className="space-y-6 text-gray-400 text-sm">
            <li className="flex items-center gap-4">
              <Phone size={18} className="text-brand-accent" />
              <a href="tel:+917020115356" className="hover:text-white transition-colors font-semibold">+91 7020115356</a>
            </li>
            <li className="flex items-center gap-4">
              <Mail size={18} className="text-brand-accent" />
              <a href="mailto:info@aiacumetech.com" className="hover:text-white transition-colors font-semibold">info@aiacumetech.com</a>
            </li>
            <li className="flex items-start gap-4">
              <MapPin size={18} className="text-brand-accent mt-1" />
              <span className="font-semibold">Pune, Maharashtra, India</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-500 font-bold uppercase tracking-widest">
        <p>© {new Date().getFullYear()} AI Acume Tech. All rights reserved.</p>
        <div className="flex gap-10">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <TopHeader />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}
