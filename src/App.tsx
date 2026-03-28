import React, { useRef, useMemo } from "react";
import { 
  motion, 
  useScroll, 
  useTransform, 
  useSpring, 
  useInView,
  AnimatePresence
} from "motion/react";
import { 
  Droplets, 
  Wrench, 
  Clock, 
  ShieldCheck, 
  Phone, 
  ChevronRight, 
  Star, 
  MapPin, 
  CheckCircle2,
  ArrowRight,
  Menu,
  X
} from "lucide-react";
import { Builder } from '@builder.io/react';
import { SmoothScroll } from "./components/SmoothScroll";
import { cn } from "./lib/utils";

const LOGO_URL = "https://image2url.com/r2/default/images/1774487585437-de714b4a-6667-4d90-8fb6-b1ab9c7d046e.png";

// --- Components ---

interface NavbarProps {
  logoUrl?: string;
  companyName?: string;
  servicesLabel?: string;
  processLabel?: string;
  contactLabel?: string;
  phone?: string;
}

export const Navbar = ({
  logoUrl = LOGO_URL,
  companyName = "DO IT ONCE",
  servicesLabel = "Services",
  processLabel = "Our Process",
  contactLabel = "Contact",
  phone = "(707) 400-3348"
}: NavbarProps) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.9)"]
  );
  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ["blur(0px)", "blur(12px)"]
  );

  return (
    <motion.nav 
      style={{ backgroundColor, backdropBlur }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between border-b border-transparent transition-colors duration-300"
    >
      <div className="flex items-center gap-2">
        <img src={logoUrl} alt={companyName} className="h-12 w-auto" />
        <span className="font-display font-bold text-xl tracking-tight hidden sm:block">
          {companyName} <span className="text-brand-red">PLUMBING</span>
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8 font-medium text-sm uppercase tracking-widest">
        <a href="#services" className="hover:text-brand-red transition-colors">{servicesLabel}</a>
        <a href="#process" className="hover:text-brand-red transition-colors">{processLabel}</a>
        <a href="#contact" className="hover:text-brand-red transition-colors">{contactLabel}</a>
        <a href={`tel:${phone.replace(/\D/g, '')}`} className="flex items-center gap-2 bg-brand-red text-white px-6 py-3 rounded-full hover:bg-brand-navy transition-all shadow-lg hover:shadow-brand-red/20">
          <Phone size={16} />
          {phone}
        </a>
      </div>

      <button className="md:hidden text-brand-navy" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X /> : <Menu />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-2xl p-6 flex flex-col gap-4 md:hidden"
          >
            <a href="#services" onClick={() => setIsOpen(false)}>{servicesLabel}</a>
            <a href="#process" onClick={() => setIsOpen(false)}>{processLabel}</a>
            <a href="#contact" onClick={() => setIsOpen(false)}>{contactLabel}</a>
            <a href={`tel:${phone.replace(/\D/g, '')}`} className="bg-brand-red text-white p-4 rounded-xl text-center">Call Now</a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

interface HeroProps {
  tagline?: string;
  headline?: string;
  headlineItalic?: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  exploreText?: string;
}

export const Hero = ({
  tagline = "No Repeats, Just Results",
  headline = "DO IT RIGHT,",
  headlineItalic = "DO IT ONCE.",
  description = "Got plumbing problems? Whether it's a stubborn clog, a leaking pipe, or a broken water heater, we've got you covered. We tackle all your home’s plumbing issues with speed, precision, and lasting results.",
  ctaText = "Schedule Appointment",
  ctaHref = "#quote",
  exploreText = "Explore Services"
}: HeroProps) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 15]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Background 3D Elements */}
      <motion.div style={{ y: y1, rotate, scale }} className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <svg viewBox="0 0 1000 1000" className="w-full h-full">
          <path d="M0,500 Q250,400 500,500 T1000,500" stroke="currentColor" fill="none" strokeWidth="20" />
          <path d="M0,600 Q250,500 500,600 T1000,600" stroke="currentColor" fill="none" strokeWidth="10" />
          <circle cx="200" cy="200" r="50" fill="currentColor" />
          <circle cx="800" cy="800" r="100" fill="currentColor" />
        </svg>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1 rounded-full bg-brand-red/10 text-brand-red font-bold text-xs uppercase tracking-[0.2em] mb-6">
            {tagline}
          </span>
          <h1 className="font-display font-bold text-6xl md:text-8xl leading-[0.9] tracking-tighter mb-8">
            {headline} <br />
            <span className="text-brand-red italic">{headlineItalic}</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-brand-navy/70 mb-10">
            {description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={ctaHref} className="w-full sm:w-auto bg-brand-navy text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-brand-red transition-all shadow-2xl">
              {ctaText}
            </a>
            <a href="#services" className="w-full sm:w-auto flex items-center justify-center gap-2 font-bold text-lg hover:text-brand-red transition-colors">
              {exploreText} <ArrowRight size={20} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating 3D Pipe Visual */}
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-[-10%] right-[-5%] w-1/3 aspect-square bg-gradient-to-br from-brand-red to-brand-navy rounded-full blur-[120px] opacity-20"
      />
    </section>
  );
};

interface StatItem {
  label: string;
  value: string;
}

interface StatsProps {
  stats?: StatItem[];
}

export const Stats = ({
  stats = [
    { label: "Years in Business", value: "17+" },
    { label: "Projects Completed", value: "500+" },
  ]
}: StatsProps) => {
  return (
    <section className="py-24 bg-brand-navy text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-12 md:gap-32">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center min-w-[200px]"
            >
              <div className="font-display font-bold text-5xl md:text-7xl mb-2 text-brand-yellow">
                {stat.value}
              </div>
              <div className="text-xs uppercase tracking-widest opacity-60 font-bold">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface ServiceItem {
  title: string;
  description: string;
  details: string[];
  iconName: 'Droplets' | 'Clock' | 'Wrench' | 'ShieldCheck';
  color: string;
}

interface ServicesProps {
  title?: string;
  titleAccent?: string;
  description?: string;
  services?: ServiceItem[];
}

const IconMap = {
  Droplets: Droplets,
  Clock: Clock,
  Wrench: Wrench,
  ShieldCheck: ShieldCheck
};

export const Services = ({
  title = "WHAT WE BUILD.",
  titleAccent = "YOUR STORY.",
  description = "Systems that keep your family safe. Installations that bring everyone together. Every project backed by our lifetime warranty and the Do It Once Advantage Blueprint.",
  services = [
    {
      title: "Water Heater",
      description: "We offer fast, reliable service to get your hot water flowing again—quickly and efficiently. Don't wait for more problems to arise—call us today for a hassle-free, affordable solution!",
      details: [
        "Gas & Electric Water Heaters",
        "Tankless Water Heater Install",
        "Leak Repair & Maintenance",
        "Affordable Solutions"
      ],
      iconName: "Droplets",
      color: "bg-gray-50"
    },
    {
      title: "Emergency Plumbing",
      description: "Plumbing emergency? Do It Right, Do It Once is here for you—24/7! Whether it’s a burst pipe, overflowing toilet, or a sudden leak, we’ll fix it fast and get things back to normal.",
      details: [
        "Burst Pipe Repair",
        "Overflowing Toilets",
        "Sudden Leak Detection",
        "Immediate Help Available"
      ],
      iconName: "Clock",
      color: "bg-white"
    },
    {
      title: "Plumbing and Drains",
      description: "Clogged drains or plumbing problems? From stubborn blockages to leaky pipes, we provide fast, reliable solutions that last. No mess, no stress—just expert service done right the first time.",
      details: [
        "Stubborn Blockage Removal",
        "Leaky Pipe Fixes",
        "Drain Cleaning & Jetting",
        "No Mess, No Stress"
      ],
      iconName: "Wrench",
      color: "bg-gray-50"
    },
    {
      title: "Install, Repair & Maintain",
      description: "Need plumbing install, repair, or maintenance? whether you're upgrading fixtures, fixing leaks, or keeping things in top shape. We provide expert service that’s fast, reliable, and built to last.",
      details: [
        "Fixture Upgrades",
        "System Maintenance",
        "Worry-Free Plumbing",
        "Expert Service Built to Last"
      ],
      iconName: "ShieldCheck",
      color: "bg-white"
    }
  ]
}: ServicesProps) => {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="mb-24 max-w-3xl">
          <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tighter mb-8">
            {title} <br />
            <span className="text-brand-red">{titleAccent}</span>
          </h2>
          <p className="text-xl text-brand-navy/60">
            {description}
          </p>
        </div>

        <div className="relative">
          {services.map((service, i) => {
            const Icon = IconMap[service.iconName] || Wrench;
            return (
              <div key={i} className="sticky top-32 mb-[10vh]">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 50 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={cn(
                    "min-h-[60vh] w-full rounded-[40px] p-10 md:p-20 shadow-2xl border border-gray-100 flex flex-col md:flex-row gap-12 items-center",
                    service.color
                  )}
                >
                  <div className="w-full md:w-1/2">
                    <div className="mb-8"><Icon className="text-brand-red" size={48} /></div>
                    <h3 className="font-display font-bold text-4xl md:text-6xl mb-6">{service.title}</h3>
                    <p className="text-xl text-brand-navy/70 mb-8">{service.description}</p>
                    <div className="flex items-center gap-2 font-bold text-brand-red group cursor-pointer">
                      Explore Service <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
                    </div>
                  </div>
                  
                  <div className="w-full md:w-1/2 bg-white/50 rounded-3xl p-8 md:p-12 backdrop-blur-sm border border-white/20">
                    <h4 className="font-bold uppercase tracking-widest text-xs mb-8 opacity-50">Key Service Features</h4>
                    <ul className="space-y-6">
                      {service.details.map((detail, j) => (
                        <motion.li 
                          key={j} 
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + (j * 0.1) }}
                          className="flex items-center gap-4 text-lg md:text-xl font-medium"
                        >
                          <div className="w-3 h-3 rounded-full bg-brand-red shadow-[0_0_10px_rgba(227,30,36,0.4)]" />
                          {detail}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

interface StepItem {
  num: string;
  phase: string;
  details: string[];
}

interface AdvantageBlueprintProps {
  title?: string;
  titleAccent?: string;
  description?: string;
  ctaText?: string;
  steps?: StepItem[];
}

export const AdvantageBlueprint = ({
  title = "THE DO IT ONCE",
  titleAccent = "BLUEPRINT.",
  description = "The worst part of any renovation isn't the work. It's not knowing. We built the Advantage Blueprint to fix that.",
  ctaText = "See the full process",
  steps = [
    {
      num: "01",
      phase: "Vision Crafting",
      details: [
        "Discovery Call — we dig into your vision, budget, and timeline",
        "On-Site Consultation — we come to you, build a real proposal",
        "Fine-Tuning Session — we perfect every detail before we start"
      ]
    },
    {
      num: "02",
      phase: "Precision Execution",
      details: [
        "Countdown Email — we get you ready for the work day",
        "Final Check-In — a quick call days before to make sure everything is set",
        "Daily Progress Reports — our crew updates you every single day"
      ]
    },
    {
      num: "03",
      phase: "Lasting Excellence",
      details: [
        "The Grand Reveal — we walk the project with you",
        "Triple Crown Follow-Up — we check in at 3 days, 3 weeks, and 3 months",
        "Lifetime Coverage — for as long as you own your home"
      ]
    }
  ]
}: AdvantageBlueprintProps) => {
  return (
    <section id="process" className="py-32 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-20 items-start">
          <div className="md:sticky md:top-32 w-full md:w-1/3">
            <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tighter mb-8">
              {title} <br />
              <span className="text-brand-red">{titleAccent}</span>
            </h2>
            <p className="text-lg text-brand-navy/60 mb-8">
              {description}
            </p>
            <button className="bg-brand-navy text-white px-8 py-4 rounded-full font-bold hover:bg-brand-red transition-all">
              {ctaText}
            </button>
          </div>

          <div className="w-full md:w-2/3 space-y-12">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-12 rounded-[40px] shadow-sm border border-gray-100"
              >
                <div className="text-brand-red font-display font-bold text-6xl mb-6">{step.num}</div>
                <h3 className="font-display font-bold text-4xl mb-8">{step.phase}</h3>
                <ul className="space-y-4">
                  {step.details.map((detail, j) => (
                    <li key={j} className="flex items-start gap-4 text-lg text-brand-navy/70">
                      <CheckCircle2 className="text-brand-red shrink-0 mt-1" size={20} />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

interface ReviewItem {
  name: string;
  location: string;
  text: string;
  initials: string;
}

interface ReviewsProps {
  title?: string;
  titleAccent?: string;
  reviews?: ReviewItem[];
}

export const Reviews = ({
  title = "REAL CUSTOMERS.",
  titleAccent = "REAL RESULTS.",
  reviews = [
    {
      name: "Marianne Elliott",
      location: "Saskatoon, SK",
      text: "We are so very pleased with our service. Ryan and his team were Amazing!!! They are very knowledgeable, professional and courteous!! Excellent service!!",
      initials: "ME"
    },
    {
      name: "Dustin Hanson",
      location: "Saskatoon, SK",
      text: "Ryan and his team were beyond helpful every step of the way. Numerous people have stopped to ask us who did our work, and it's no wonder why. A stand up team.",
      initials: "DH"
    },
    {
      name: "Maureen Desjardins",
      location: "Saskatoon, SK",
      text: "Ryan and his crew were prompt, installed new components to stabilize and level our system. We are 100% pleased. Would recommend to everyone!",
      initials: "MD"
    }
  ]
}: ReviewsProps) => {
  return (
    <section id="reviews" className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tighter mb-6">
            {title} <br />
            <span className="text-brand-red">{titleAccent}</span>
          </h2>
          <div className="flex items-center justify-center gap-1 text-brand-yellow">
            <Star fill="currentColor" />
            <Star fill="currentColor" />
            <Star fill="currentColor" />
            <Star fill="currentColor" />
            <Star fill="currentColor" />
            <span className="ml-2 text-brand-navy font-bold">Over 67 five-star reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-gray-50 p-10 rounded-[40px] relative"
            >
              <div className="absolute top-[-20px] left-10 w-12 h-12 bg-brand-red text-white flex items-center justify-center rounded-full font-bold">
                {review.initials}
              </div>
              <p className="text-lg italic text-brand-navy/80 mb-8 mt-4">"{review.text}"</p>
              <div>
                <div className="font-bold text-brand-navy">{review.name}</div>
                <div className="text-sm opacity-50">{review.location}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface ContactFormProps {
  title?: string;
  titleAccent?: string;
  description?: string;
  locationTitle?: string;
  locationAddress?: string;
  contactTitle?: string;
  contactPhone?: string;
  licenseTitle?: string;
  licenseNumber?: string;
}

export const ContactForm = ({
  title = "CONTACT",
  titleAccent = "US.",
  description = "Interested in working together? Fill out some info and we will be in touch shortly. We can’t wait to hear from you!",
  locationTitle = "Location",
  locationAddress = "1146 Heron Ct. Fairfield, Ca 94533",
  contactTitle = "Contact",
  contactPhone = "(707) 400-3348",
  licenseTitle = "License",
  licenseNumber = "California Plumbing License: 1128006"
}: ContactFormProps) => {
  return (
    <section id="contact" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-20">
          <div className="w-full md:w-1/2">
            <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tighter mb-8">
              {title} <span className="text-brand-red">{titleAccent}</span>
            </h2>
            <p className="text-xl text-brand-navy/60 mb-12">
              {description}
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-brand-red/10 rounded-full flex items-center justify-center text-brand-red shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">{locationTitle}</h4>
                  <p className="opacity-60">{locationAddress}</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-brand-red/10 rounded-full flex items-center justify-center text-brand-red shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">{contactTitle}</h4>
                  <p className="opacity-60">{contactPhone}</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-brand-red/10 rounded-full flex items-center justify-center text-brand-red shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">{licenseTitle}</h4>
                  <p className="opacity-60">{licenseNumber}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 bg-gray-50 p-10 md:p-16 rounded-[40px]">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest opacity-50">First Name *</label>
                  <input type="text" required className="w-full bg-white border border-gray-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-brand-red/20 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest opacity-50">Last Name *</label>
                  <input type="text" required className="w-full bg-white border border-gray-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-brand-red/20 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest opacity-50">Email *</label>
                <input type="email" required className="w-full bg-white border border-gray-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-brand-red/20 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest opacity-50">Message *</label>
                <textarea required rows={4} className="w-full bg-white border border-gray-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-brand-red/20 transition-all resize-none"></textarea>
              </div>
              <button type="submit" className="w-full bg-brand-red text-white py-5 rounded-xl font-bold text-lg hover:bg-brand-navy transition-all shadow-xl hover:shadow-brand-red/20">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

interface FooterProps {
  logoUrl?: string;
  companyName?: string;
  companyNameAccent?: string;
  description?: string;
  phone?: string;
  address?: string;
}

export const Footer = ({
  logoUrl = LOGO_URL,
  companyName = "DO IT ONCE",
  companyNameAccent = "PLUMBING",
  description = "No Repeats, Just Results—Do It Right, Do It Once. California Plumbing License: 1128006",
  phone = "(707) 400-3348",
  address = "1146 Heron Ct. Fairfield, Ca 94533"
}: FooterProps) => {
  return (
    <footer className="bg-brand-navy text-white pt-32 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-2">
            <div className="flex items-center gap-4 mb-8">
              <img src={logoUrl} alt="Logo" className="h-20 w-auto" />
              <div className="font-display font-bold text-3xl leading-none">
                {companyName} <br />
                <span className="text-brand-red">{companyNameAccent}</span>
              </div>
            </div>
            <p className="text-xl opacity-60 max-w-md mb-10">
              {description}
            </p>
            <div className="flex flex-col gap-2">
              <a href={`tel:${phone.replace(/\D/g, '')}`} className="text-3xl font-display font-bold hover:text-brand-red transition-colors">
                {phone}
              </a>
              <p className="opacity-60">{address}</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-8 text-brand-yellow">Services</h4>
            <ul className="space-y-4 opacity-70">
              <li><a href="#" className="hover:text-brand-red transition-colors">Emergency Repairs</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Precision Installations</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Lifetime Maintenance</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Custom Solutions</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">3D System Design</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-8 text-brand-yellow">Company</h4>
            <ul className="space-y-4 opacity-70">
              <li><a href="#" className="hover:text-brand-red transition-colors">Our Process</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Portfolio</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Get a Quote</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 opacity-40 text-sm">
          <div>© 2026 Do It Once Plumbing LTD. All rights reserved.</div>
          <div className="flex gap-8">
            <span>WCB Compliant</span>
            <span>$5M Liability Insurance</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

interface FinalCTAProps {
  headline?: string;
  headlineAccent?: string;
  description?: string;
  phone?: string;
  ctaText?: string;
}

export const FinalCTA = ({
  headline = "SCHEDULE A",
  headlineAccent = "COMPLIMENTARY CONSULTATION",
  description = "Schedule your plumbing appointment with ease through our seamless online booking system. Our expert technicians are ready to provide prompt and reliable service tailored to your needs.",
  phone = "(707) 400-3348",
  ctaText = "Book Now"
}: FinalCTAProps) => {
  return (
    <section id="quote" className="py-32 bg-brand-red text-white text-center relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="container mx-auto px-6 relative z-10"
      >
        <h2 className="font-display font-bold text-5xl md:text-8xl tracking-tighter mb-12">
          {headline} <br />
          <span className="text-brand-navy italic text-4xl md:text-6xl block mt-4">{headlineAccent}</span>
        </h2>
        <p className="text-2xl mb-12 opacity-80 max-w-2xl mx-auto">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a href={`tel:${phone.replace(/\D/g, '')}`} className="bg-brand-navy text-white px-12 py-6 rounded-full font-bold text-xl hover:bg-white hover:text-brand-navy transition-all shadow-2xl">
            Call {phone}
          </a>
          <button className="bg-white text-brand-red px-12 py-6 rounded-full font-bold text-xl hover:bg-brand-navy hover:text-white transition-all shadow-2xl">
            {ctaText}
          </button>
        </div>
      </motion.div>
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M0,50 Q25,0 50,50 T100,50" stroke="white" fill="none" strokeWidth="0.5" />
          <path d="M0,60 Q25,10 50,60 T100,60" stroke="white" fill="none" strokeWidth="0.2" />
        </svg>
      </div>
    </section>
  );
};

// --- Builder Registration ---

Builder.registerComponent(Navbar, {
  name: 'Navbar',
  inputs: [
    { name: 'logoUrl', type: 'file', allowedFileTypes: ['jpeg', 'jpg', 'png', 'svg'], defaultValue: LOGO_URL },
    { name: 'companyName', type: 'string', defaultValue: 'DO IT ONCE' },
    { name: 'servicesLabel', type: 'string', defaultValue: 'Services' },
    { name: 'processLabel', type: 'string', defaultValue: 'Our Process' },
    { name: 'contactLabel', type: 'string', defaultValue: 'Contact' },
    { name: 'phone', type: 'string', defaultValue: '(707) 400-3348' },
  ],
});

Builder.registerComponent(Hero, {
  name: 'Hero',
  inputs: [
    { name: 'tagline', type: 'string', defaultValue: 'No Repeats, Just Results' },
    { name: 'headline', type: 'string', defaultValue: 'DO IT RIGHT,' },
    { name: 'headlineItalic', type: 'string', defaultValue: 'DO IT ONCE.' },
    { name: 'description', type: 'longText', defaultValue: "Got plumbing problems? Whether it's a stubborn clog, a leaking pipe, or a broken water heater, we've got you covered. We tackle all your home’s plumbing issues with speed, precision, and lasting results." },
    { name: 'ctaText', type: 'string', defaultValue: 'Schedule Appointment' },
    { name: 'ctaHref', type: 'string', defaultValue: '#quote' },
    { name: 'exploreText', type: 'string', defaultValue: 'Explore Services' },
  ],
});

Builder.registerComponent(Stats, {
  name: 'Stats',
  inputs: [
    {
      name: 'stats',
      type: 'list',
      defaultValue: [
        { label: "Years in Business", value: "17+" },
        { label: "Projects Completed", value: "500+" },
      ],
      subFields: [
        { name: 'label', type: 'string' },
        { name: 'value', type: 'string' },
      ],
    },
  ],
});

Builder.registerComponent(Services, {
  name: 'Services',
  inputs: [
    { name: 'title', type: 'string', defaultValue: 'WHAT WE BUILD.' },
    { name: 'titleAccent', type: 'string', defaultValue: 'YOUR STORY.' },
    { name: 'description', type: 'longText', defaultValue: 'Systems that keep your family safe. Installations that bring everyone together. Every project backed by our lifetime warranty and the Do It Once Advantage Blueprint.' },
    {
      name: 'services',
      type: 'list',
      defaultValue: [
        {
          title: "Water Heater",
          description: "We offer fast, reliable service to get your hot water flowing again—quickly and efficiently.",
          details: ["Gas & Electric Water Heaters", "Tankless Water Heater Install"],
          iconName: "Droplets",
          color: "bg-gray-50"
        }
      ],
      subFields: [
        { name: 'title', type: 'string' },
        { name: 'description', type: 'longText' },
        { name: 'details', type: 'list', subFields: [{ name: 'item', type: 'string' }] },
        { name: 'iconName', type: 'string', enum: ['Droplets', 'Clock', 'Wrench', 'ShieldCheck'] },
        { name: 'color', type: 'string' },
      ],
    },
  ],
});

Builder.registerComponent(AdvantageBlueprint, {
  name: 'AdvantageBlueprint',
  inputs: [
    { name: 'title', type: 'string', defaultValue: 'THE DO IT ONCE' },
    { name: 'titleAccent', type: 'string', defaultValue: 'BLUEPRINT.' },
    { name: 'description', type: 'longText', defaultValue: "The worst part of any renovation isn't the work. It's not knowing. We built the Advantage Blueprint to fix that." },
    { name: 'ctaText', type: 'string', defaultValue: 'See the full process' },
    {
      name: 'steps',
      type: 'list',
      defaultValue: [
        { num: "01", phase: "Vision Crafting", details: ["Discovery Call", "On-Site Consultation"] }
      ],
      subFields: [
        { name: 'num', type: 'string' },
        { name: 'phase', type: 'string' },
        { name: 'details', type: 'list', subFields: [{ name: 'item', type: 'string' }] },
      ],
    },
  ],
});

Builder.registerComponent(Reviews, {
  name: 'Reviews',
  inputs: [
    { name: 'title', type: 'string', defaultValue: 'REAL CUSTOMERS.' },
    { name: 'titleAccent', type: 'string', defaultValue: 'REAL RESULTS.' },
    {
      name: 'reviews',
      type: 'list',
      defaultValue: [
        { name: "Marianne Elliott", location: "Saskatoon, SK", text: "Excellent service!!", initials: "ME" }
      ],
      subFields: [
        { name: 'name', type: 'string' },
        { name: 'location', type: 'string' },
        { name: 'text', type: 'longText' },
        { name: 'initials', type: 'string' },
      ],
    },
  ],
});

Builder.registerComponent(ContactForm, {
  name: 'ContactForm',
  inputs: [
    { name: 'title', type: 'string', defaultValue: 'CONTACT' },
    { name: 'titleAccent', type: 'string', defaultValue: 'US.' },
    { name: 'description', type: 'longText', defaultValue: 'Interested in working together? Fill out some info and we will be in touch shortly.' },
    { name: 'locationTitle', type: 'string', defaultValue: 'Location' },
    { name: 'locationAddress', type: 'string', defaultValue: '1146 Heron Ct. Fairfield, Ca 94533' },
    { name: 'contactTitle', type: 'string', defaultValue: 'Contact' },
    { name: 'contactPhone', type: 'string', defaultValue: '(707) 400-3348' },
    { name: 'licenseTitle', type: 'string', defaultValue: 'License' },
    { name: 'licenseNumber', type: 'string', defaultValue: 'California Plumbing License: 1128006' },
  ],
});

Builder.registerComponent(Footer, {
  name: 'Footer',
  inputs: [
    { name: 'logoUrl', type: 'file', allowedFileTypes: ['jpeg', 'jpg', 'png', 'svg'], defaultValue: LOGO_URL },
    { name: 'companyName', type: 'string', defaultValue: 'DO IT ONCE' },
    { name: 'companyNameAccent', type: 'string', defaultValue: 'PLUMBING' },
    { name: 'description', type: 'longText', defaultValue: 'No Repeats, Just Results—Do It Right, Do It Once. California Plumbing License: 1128006' },
    { name: 'phone', type: 'string', defaultValue: '(707) 400-3348' },
    { name: 'address', type: 'string', defaultValue: '1146 Heron Ct. Fairfield, Ca 94533' },
  ],
});

Builder.registerComponent(FinalCTA, {
  name: 'FinalCTA',
  inputs: [
    { name: 'headline', type: 'string', defaultValue: 'SCHEDULE A' },
    { name: 'headlineAccent', type: 'string', defaultValue: 'COMPLIMENTARY CONSULTATION' },
    { name: 'description', type: 'longText', defaultValue: 'Schedule your plumbing appointment with ease through our seamless online booking system.' },
    { name: 'phone', type: 'string', defaultValue: '(707) 400-3348' },
    { name: 'ctaText', type: 'string', defaultValue: 'Book Now' },
  ],
});

export default function App() {
  return (
    <SmoothScroll>
      <div className="font-sans">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-brand-red focus:text-white focus:px-4 focus:py-2 focus:rounded-lg">
          Skip to Content
        </a>
        <Navbar />
        <main id="main-content">
          <Hero />
          <Stats />
          <Services />
          <AdvantageBlueprint />
          <Reviews />
          <ContactForm />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
