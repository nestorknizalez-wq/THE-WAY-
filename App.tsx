
import React, { useState, useEffect, useRef } from 'react';
import { 
  CheckCircle2, 
  Video, 
  Camera, 
  Zap, 
  MessageSquare, 
  ShieldCheck, 
  ArrowRight,
  Menu,
  X,
  Sparkles,
  ExternalLink,
  Mail,
  Phone,
  Play,
  Layers,
  Cpu,
  Star,
  Activity
} from 'lucide-react';

// --- Constants ---
const PHONE_NUMBER = "34611586874";

// --- Components ---

const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-end font-black tracking-tighter leading-none ${className}`}>
    <span className="text-white">THE WAY</span>
    <span className="w-3 h-3 bg-red-500 mb-1 ml-1 rounded-sm"></span>
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-slate-950/80 backdrop-blur-2xl border-b border-white/5 py-4' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#inicio" className="hover:opacity-80 transition-opacity">
          <Logo className="text-2xl" />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <a href="#servicios" className="text-xs uppercase tracking-widest font-bold text-slate-400 hover:text-white transition-colors">Servicios</a>
          <a href="#portfolio" className="text-xs uppercase tracking-widest font-bold text-slate-400 hover:text-white transition-colors">Portfolio</a>
          <a href="#planes" className="text-xs uppercase tracking-widest font-bold text-slate-400 hover:text-white transition-colors">Planes</a>
          <a href={`https://wa.me/${PHONE_NUMBER}?text=Hola,%20me%20gustaría%20obtener%20más%20información%20sobre%20vuestros%20servicios.`} target="_blank" className="bg-white hover:bg-red-500 hover:text-white text-black px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all transform active:scale-95">
            Contacto
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-slate-950 border-b border-white/10 p-8 flex flex-col gap-6 animate-in fade-in slide-in-from-top-4 duration-300">
          <a href="#servicios" onClick={() => setIsOpen(false)} className="text-2xl font-black tracking-tighter uppercase">Servicios</a>
          <a href="#portfolio" onClick={() => setIsOpen(false)} className="text-2xl font-black tracking-tighter uppercase">Portfolio</a>
          <a href="#planes" onClick={() => setIsOpen(false)} className="text-2xl font-black tracking-tighter uppercase">Planes</a>
          <a href={`https://wa.me/${PHONE_NUMBER}`} target="_blank" className="w-full bg-white text-black py-5 text-center font-black uppercase tracking-widest rounded-2xl">Contactar</a>
        </div>
      )}
    </nav>
  );
};

const HeroBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (bannerRef.current) observer.observe(bannerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="inicio" className="relative pt-48 pb-12 md:pt-64 overflow-hidden">
      <div className="hero-glow top-0 left-1/2 -translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center mb-24">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-[10px] font-bold uppercase tracking-[0.25em] mb-10 backdrop-blur-md animate-pulse">
            <Sparkles size={12} className="text-red-500" /> New Era of Digital Creation
          </div>
          <h1 className="text-7xl md:text-[11rem] font-black leading-[0.8] tracking-tighter mb-12 text-white uppercase">
            NUEVA <br/><span className="text-transparent" style={{ WebkitTextStroke: '2px white' }}>VISIÓN.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 mb-14 max-w-3xl mx-auto leading-relaxed font-light">
            Creamos el contenido que tu marca necesita antes de que sepa que lo necesita. <span className="text-white font-bold tracking-tight italic">IA nivel editorial.</span>
          </p>
        </div>

        {/* THE MASTER BANNER */}
        <div 
          ref={bannerRef}
          className={`relative max-w-7xl mx-auto rounded-[4rem] overflow-hidden transition-all duration-[2000ms] ease-out shadow-2xl border border-white/5 bg-black
            ${isVisible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-20 scale-95 opacity-0'}`}
        >
          {/* Main Visual: AI Model in futuristic setting */}
          <div className="aspect-[16/8] md:aspect-[21/9] relative group">
            <img 
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=100&w=2000" 
              alt="AI Vision"
              className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-80 transition-all duration-[3000ms]"
            />
            
            {/* Gradients to fade into black */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-60"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>

            {/* Neural Overlay Elements */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
               <div className="relative w-full h-full overflow-hidden">
                  {/* Floating Tech Dots */}
                  {[...Array(6)].map((_, i) => (
                    <div 
                      key={i} 
                      className="absolute w-2 h-2 bg-red-500 rounded-full animate-ping opacity-20"
                      style={{ 
                        top: `${20 + i * 15}%`, 
                        left: `${15 + (i % 3) * 30}%`,
                        animationDelay: `${i * 0.5}s`
                      }}
                    />
                  ))}
               </div>
            </div>

            {/* Banner Text / CTA */}
            <div className="absolute bottom-16 left-12 md:left-24 max-w-2xl text-left">
              <div className="flex items-center gap-4 mb-6">
                 <Activity className="text-red-500 w-6 h-6" />
                 <span className="text-[10px] font-black tracking-[0.5em] uppercase text-white/40">Neural Processing Live</span>
              </div>
              <h2 className="text-4xl md:text-7xl font-black text-white leading-none uppercase tracking-tighter mb-8">
                TU MARCA <br/><span className="text-red-500">REDEFINIDA.</span>
              </h2>
              <div className="flex items-center gap-10">
                 <button className="bg-white text-black px-10 py-5 rounded-full font-black uppercase tracking-widest text-xs hover:bg-red-500 hover:text-white transition-all transform hover:scale-105 active:scale-95">
                    Empezar Ahora
                 </button>
                 <div className="hidden md:flex flex-col">
                    <span className="text-[9px] font-bold text-white/30 uppercase tracking-widest">Available Slots</span>
                    <span className="text-lg font-black text-white">MARCH 2025</span>
                 </div>
              </div>
            </div>
            
            {/* Side Branding */}
            <div className="absolute top-12 right-12 hidden md:block">
               <Logo className="text-2xl opacity-20 hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const PortfolioGallery = () => {
  const examples = [
    {
      label: "AI VIDEO CREATOR",
      image: "https://images.unsplash.com/photo-1635322966219-b75ed372eb01?auto=format&fit=crop&q=80&w=800",
      category: "CINEMATIC PROCESS",
      meta: "01"
    },
    {
      label: "AI CLONES",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
      category: "DIGITAL IDENTITY",
      meta: "02"
    },
    {
      label: "AI UPSCALE PRO",
      image: "https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&q=80&w=800",
      category: "DETAIL ENHANCER",
      meta: "03"
    },
    {
      label: "AI IMG CREATOR",
      image: "https://images.unsplash.com/photo-1506634572416-48cdfe530110?auto=format&fit=crop&q=80&w=800",
      category: "HIGH FASHION",
      meta: "04"
    }
  ];

  return (
    <section id="portfolio" className="py-32 bg-slate-950 scroll-mt-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-8 leading-none">Resultados <br/><span className="text-red-500">Insuperables.</span></h2>
            <p className="text-slate-500 text-lg font-light">Echa un vistazo a la calidad que nuestra IA puede inyectar a tu marca.</p>
          </div>
          <a href="https://www.behance.net/nestorcanizalez" target="_blank" className="text-xs font-black uppercase tracking-[0.3em] text-white hover:text-red-500 transition-colors flex items-center gap-2 mb-2">
            Ver todo en Behance <ArrowRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {examples.map((item, idx) => (
            <div key={idx} className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden group cursor-crosshair bg-slate-900 border border-white/5">
              <img 
                src={item.image} 
                alt={item.label} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[1500ms] ease-out"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90 transition-opacity group-hover:opacity-70"></div>
              
              {/* Vertical Text Styling */}
              <div className="absolute left-6 top-1/2 -translate-y-1/2 origin-left -rotate-90">
                <span className="text-[11px] font-black tracking-[0.4em] text-white whitespace-nowrap opacity-60 group-hover:opacity-100 transition-opacity">
                  {item.label}
                </span>
              </div>

              {/* Top Elements */}
              <div className="absolute top-8 left-8 right-8 flex justify-between items-start">
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/40">GEN_0{idx + 1}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,1)]"></div>
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-red-500">{item.category}</span>
                  </div>
                </div>
                <div className="p-2 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 text-white/40 group-hover:text-red-500 transition-colors">
                  <Layers size={18} />
                </div>
              </div>

              {/* Bottom Branding Effect */}
              <div className="absolute bottom-10 left-8 right-8 flex justify-between items-end">
                <div>
                   <h4 className="text-[10px] font-black tracking-[0.4em] text-white/30 mb-2 uppercase">Processed by AI</h4>
                   <div className="w-12 h-[2px] bg-red-500 rounded-full group-hover:w-24 transition-all duration-700"></div>
                </div>
                <span className="text-3xl font-black text-white/10 group-hover:text-white/30 transition-colors">2025</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const steps = [
    {
      title: "Generación IA",
      desc: "Producción visual de vanguardia utilizando los modelos de IA más avanzados del mundo.",
      icon: <Zap className="w-6 h-6 text-white" />
    },
    {
      title: "Videos Cortos",
      desc: "Contenido dinámico diseñado para retención máxima en Reels, TikTok y YouTube Shorts.",
      icon: <Video className="w-6 h-6 text-white" />
    },
    {
      title: "Lifestyle Pro",
      desc: "Fotografía que respira calidad editorial, capturando la esencia única de tu producto.",
      icon: <Camera className="w-6 h-6 text-white" />
    },
    {
      title: "Estrategia Visual",
      desc: "No solo creamos imágenes; diseñamos activos digitales que impulsan decisiones de compra.",
      icon: <ShieldCheck className="w-6 h-6 text-white" />
    }
  ];

  return (
    <section id="servicios" className="py-32 bg-slate-950 scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-24">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-8 leading-none">Tu Ventaja <br/><span className="text-red-500">Competitiva.</span></h2>
            <p className="text-slate-500 font-light text-xl">Fusión perfecta entre el criterio humano y la potencia computacional.</p>
          </div>
          <div className="h-[1px] flex-grow bg-white/10 mb-6 hidden md:block"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="p-12 bg-white/[0.03] border border-white/5 rounded-[2.5rem] hover:bg-white/[0.06] hover:border-red-500/30 transition-all group">
              <div className="mb-10 p-4 bg-red-500 w-fit rounded-2xl shadow-lg shadow-red-500/20 group-hover:scale-110 transition-transform">
                {step.icon}
              </div>
              <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    {
      name: 'Essential',
      price: '$450 – $500',
      desc: 'Presencia constante y de alta calidad.',
      features: ['5–6 videos cortos IA', '10–15 fotos lifestyle', 'Estrategia creativa', 'Formato optimizado 9:16']
    },
    {
      name: 'Professional',
      price: '$800 – $900',
      desc: 'Para marcas que buscan liderar su nicho.',
      highlighted: true,
      features: ['10–12 videos cortos IA', '20–30 fotos lifestyle', 'Estrategia + Guiones', 'Calendario de contenido', 'Reunión estratégica']
    },
    {
      name: 'Premium',
      price: '$1,300 – $1,500',
      desc: 'Dominación total y volumen masivo.',
      features: ['15–20 videos cortos IA', '40–60 fotos lifestyle', 'Estrategia Integral', 'Calendario completo', 'Soporte prioritario', 'Revisiones ilimitadas']
    }
  ];

  return (
    <section id="planes" className="py-32 bg-slate-900/20 scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-8 leading-none">Elige <br/><span className="text-red-500">TU CAMINO.</span></h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg font-light">Planes escalables para marcas con visión de futuro.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`p-12 rounded-[3rem] border transition-all duration-500 flex flex-col group ${plan.highlighted ? 'bg-white text-black border-transparent scale-105 z-10 shadow-2xl shadow-white/10' : 'bg-white/[0.03] border-white/10 hover:border-white/20 text-white'}`}
            >
              <div className="mb-14">
                <h3 className={`text-xs uppercase tracking-[0.4em] font-black mb-6 ${plan.highlighted ? 'text-red-500' : 'text-slate-500'}`}>{plan.name}</h3>
                <div className="text-5xl font-black tracking-tighter mb-4">{plan.price}</div>
                <p className={`text-sm ${plan.highlighted ? 'text-slate-600' : 'text-slate-500'} font-medium`}>{plan.desc}</p>
              </div>

              <div className="space-y-6 mb-16 flex-grow">
                {plan.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-4 text-sm font-bold">
                    <div className={`w-2 h-2 rounded-full ${plan.highlighted ? 'bg-red-500' : 'bg-red-500/50'}`}></div>
                    <span className={plan.highlighted ? 'text-slate-800' : 'text-slate-300'}>{feature}</span>
                  </div>
                ))}
              </div>

              <a 
                href={`https://wa.me/${PHONE_NUMBER}?text=Hola%20THE%20WAY,%20estoy%20interesado%20en%20el%20plan%20${plan.name}.`}
                target="_blank"
                className={`w-full py-6 rounded-2xl font-black uppercase tracking-widest text-xs text-center transition-all transform active:scale-95 ${plan.highlighted ? 'bg-black text-white hover:bg-red-500' : 'bg-white text-black hover:bg-red-500 hover:text-white'}`}
              >
                Solicitar Plan
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 pt-32 pb-16 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-20 mb-32">
          <div className="col-span-1">
            <Logo className="text-4xl mb-10" />
            <p className="text-slate-500 text-base leading-relaxed max-w-xs mb-10 font-light">
              Abriendo nuevos caminos visuales a través de la innovación tecnológica y el rigor creativo.
            </p>
          </div>
          
          <div className="flex flex-col gap-8">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-red-500">Contacto</span>
            <div className="space-y-4">
              <a href="mailto:nestyfilms@gmail.com" className="flex items-center gap-4 text-lg text-white hover:text-red-500 transition-colors font-bold tracking-tight">
                <Mail size={20} /> nestyfilms@gmail.com
              </a>
              <a href={`https://wa.me/${PHONE_NUMBER}`} target="_blank" className="flex items-center gap-4 text-lg text-white hover:text-red-500 transition-colors font-bold tracking-tight">
                <Phone size={20} /> +34 611 586 874
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-red-500">Social</span>
            <a href="https://www.behance.net/nestorcanizalez" target="_blank" className="text-3xl text-white hover:text-red-500 transition-colors uppercase font-black tracking-tighter block">BEHANCE</a>
            <div className="flex items-center gap-2 text-xs text-slate-600 font-bold uppercase tracking-widest">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Slots disponibles este mes
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-700 text-[10px] uppercase tracking-[0.4em] font-black">
            © {new Date().getFullYear()} THE WAY STUDIO.
          </p>
          <div className="flex gap-12">
            <a href="#" className="text-slate-700 text-[10px] uppercase tracking-[0.4em] font-black hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-slate-700 text-[10px] uppercase tracking-[0.4em] font-black hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="min-h-screen selection:bg-red-500 selection:text-white">
      <Navbar />
      <main>
        <HeroBanner />
        <Features />
        <PortfolioGallery />
        <Pricing />
      </main>
      <Footer />
      
      {/* WhatsApp Floating Button */}
      <a 
        href={`https://wa.me/${PHONE_NUMBER}?text=Hola%20THE%20WAY,%20me%20gustaría%20hablar%20sobre%20vuestros%20servicios.`}
        target="_blank"
        className="fixed bottom-12 right-12 z-40 bg-white text-black p-6 rounded-full shadow-[0_20px_50px_rgba(255,255,255,0.1)] hover:bg-red-500 hover:text-white transition-all transform hover:scale-110 active:scale-90 group"
        aria-label="Contactar por WhatsApp"
      >
        <MessageSquare size={28} className="group-hover:rotate-12 transition-transform" />
      </a>
    </div>
  );
}

export default App;
