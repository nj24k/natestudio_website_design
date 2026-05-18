import { motion } from "motion/react";
import { 
  CheckCircle2, 
  Mail, 
  ArrowRight, 
  Layout, 
  Smartphone, 
  Rocket, 
  Globe, 
  PenTool, 
  Users,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Process", href: "#process" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    { title: "Custom website design", icon: <Layout className="w-6 h-6 text-brand-blue" /> },
    { title: "Mobile-friendly layouts", icon: <Smartphone className="w-6 h-6 text-brand-blue" /> },
    { title: "Business homepage setup", icon: <Globe className="w-6 h-6 text-brand-blue" /> },
    { title: "Service pages", icon: <PenTool className="w-6 h-6 text-brand-blue" /> },
    { title: "Contact sections", icon: <Mail className="w-6 h-6 text-brand-blue" /> },
    { title: "Basic launch support", icon: <Rocket className="w-6 h-6 text-brand-blue" /> },
    { title: "Help with domain or hosting setup", icon: <Users className="w-6 h-6 text-brand-blue" /> },
  ];

  const steps = [
    { 
      id: "01", 
      title: "Tell me what you need", 
      desc: "Tell me what kind of website you need for your business or personal brand." 
    },
    { 
      id: "02", 
      title: "Design & Setup", 
      desc: "I design and set up a clean, professional website tailored to your goals." 
    },
    { 
      id: "03", 
      title: "Review & Launch", 
      desc: "You review the site, and I help prepare it for a successful launch." 
    },
  ];

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#home" className="text-xl font-bold tracking-tight text-brand-dark">
            Nate Studio 08
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-slate-600 hover:text-brand-blue transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="mailto:natestudio08@gmail.com" 
              className="bg-brand-blue text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all shadow-sm"
            >
              Get Started
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.nav 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="block text-base font-medium text-slate-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="mailto:natestudio08@gmail.com" 
                className="block text-center bg-brand-blue text-white px-5 py-3 rounded-lg text-base font-semibold"
              >
                Email Me
              </a>
            </div>
          </motion.nav>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1 
              {...fadeIn}
              className="text-4xl md:text-6xl font-bold tracking-tight text-brand-dark mb-6"
            >
              Custom Websites for <span className="text-brand-blue">Small Businesses</span>
            </motion.h1>
            <motion.p 
              {...fadeIn}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Nate Studio 08 helps small businesses get clean, modern, mobile-friendly websites that make their services look professional online.
            </motion.p>
            <motion.div 
              {...fadeIn}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a 
                href="mailto:natestudio08@gmail.com" 
                className="group w-full sm:w-auto bg-brand-blue text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center justify-center gap-2"
              >
                Email Me About a Website
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-slate-50 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div {...fadeIn}>
                <h2 className="text-2xl font-bold text-brand-dark mb-6">Clean Design, Professional Presence</h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  Nate Studio 08 creates simple, professional websites for small businesses, local services, and personal brands. The focus is on clean design, easy navigation, and helping businesses have a better online presence.
                </p>
                <div className="flex items-center gap-4 text-sm font-semibold text-brand-blue">
                  <CheckCircle2 className="w-5 h-5" />
                  No fluff, just effective design.
                </div>
              </motion.div>
              <motion.div 
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="relative h-[300px] md:h-[400px] bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                   <Layout className="w-48 h-48" />
                </div>
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-white border border-slate-100 rounded-2xl shadow-xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 w-3/4 bg-slate-100 rounded" />
                    <div className="h-4 w-1/2 bg-slate-100 rounded" />
                    <div className="h-20 w-full bg-slate-50 rounded" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 md:py-32 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Services</h2>
              <p className="text-slate-600">Everything you need to get your business online.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <motion.div 
                  key={service.title}
                  {...fadeIn}
                  transition={{ delay: index * 0.05 }}
                  className="p-8 bg-white border border-slate-100 rounded-2xl hover:border-brand-blue/30 hover:shadow-lg transition-all flex items-start gap-5"
                >
                  <div className="bg-blue-50 p-3 rounded-xl">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 pt-2">{service.title}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="py-20 md:py-32 bg-brand-dark text-white px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple 3-Step Process</h2>
              <p className="text-slate-400">How we get your website from idea to launch.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {steps.map((step, index) => (
                <motion.div 
                  key={step.id}
                  {...fadeIn}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="text-5xl font-black text-white/10 mb-4 group-hover:text-brand-blue/20 transition-colors">
                    {step.id}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-6 w-12 h-px bg-white/10" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 md:py-32 px-4 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-50 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2" />
           
          <div className="max-w-3xl mx-auto text-center">
            <motion.div {...fadeIn}>
              <h2 className="text-3xl md:text-5xl font-bold text-brand-dark mb-6">Want a website for your business?</h2>
              <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
                Send me an email and tell me what kind of website you need. I’ll reply with details and next steps.
              </p>
              
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl mb-10">
                <div className="flex flex-col items-center gap-4 mb-8">
                  <div className="bg-blue-50 p-4 rounded-full">
                    <Mail className="w-8 h-8 text-brand-blue" />
                  </div>
                  <a href="mailto:natestudio08@gmail.com" className="text-2xl font-bold text-brand-dark hover:text-brand-blue transition-colors">
                    natestudio08@gmail.com
                  </a>
                </div>
                
                <a 
                  href="mailto:natestudio08@gmail.com" 
                  className="inline-flex w-full sm:w-auto bg-brand-blue text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition-all shadow-lg items-center justify-center gap-2"
                >
                  Send Email
                  <Mail className="w-5 h-5" />
                </a>
              </div>
              <p className="text-sm text-slate-500 italic">Contact for pricing details and custom project quotes.</p>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-100 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-brand-dark font-bold text-lg">
            Nate Studio 08
          </div>
          <p className="text-slate-500 text-sm text-center">
            © {new Date().getFullYear()} Nate Studio 08. Website design services.
          </p>
          <div className="flex gap-6 text-sm font-medium text-slate-600">
             {navLinks.map(link => (
               <a key={link.name} href={link.href} className="hover:text-brand-blue transition-colors">
                 {link.name}
               </a>
             ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
