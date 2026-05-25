import { Link } from 'react-router';
import { ArrowRight, Sparkles, Leaf, Droplets, Shield, Star, ChevronRight, Clock, Heart, BookOpen } from 'lucide-react';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BotanicalBackground from '@/components/layout/BotanicalBackground';
import ProductCard from '@/components/shared/ProductCard';
import SectionHeader from '@/components/shared/SectionHeader';
import { products } from '@/data/products';
import { ingredients } from '@/data/ingredients';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <BotanicalBackground />
      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <TrustSection />
        <PhilosophySection />
        <HowItWorksSection />
        <IngredientsSection />
        <FeaturedProductsSection />
        <WellnessEditSection />
        <BrandStorySection />
        <BeautyJournalSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}

/* ===================== HERO SECTION ===================== */
function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current || !cardRef.current) return;

    const ctx = gsap.context(() => {
      // Entrance animation
      gsap.from(cardRef.current, {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.2,
      });

      // Scroll-driven exit
      gsap.to(cardRef.current, {
        x: '-18vw',
        y: '6vh',
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Decorative leaf */}
      <div className="absolute -left-20 top-1/4 w-64 h-80 opacity-20 pointer-events-none animate-float">
        <img src="/images/leaf-left.jpg" alt="" className="w-full h-full object-contain" />
      </div>
      <div className="absolute -right-16 bottom-1/4 w-56 h-64 opacity-15 pointer-events-none animate-float-delayed">
        <img src="/images/leaf-right.jpg" alt="" className="w-full h-full object-contain" />
      </div>

      {/* Hero Card */}
      <div
        ref={cardRef}
        className="glass-card flex flex-col items-center justify-center text-center px-8 py-12 md:px-16 md:py-16"
        style={{ width: 'min(860px, 82vw)', minHeight: 'min(420px, 54vh)' }}
      >
        <h1 className="font-serif text-charcoal">Aïa</h1>
        <p className="mt-4 text-lg md:text-xl text-taupe max-w-md leading-relaxed">
          A simple skincare ritual, rooted in nature.
        </p>
        <Link
          to="/assessment"
          className="pill-button pill-button-primary mt-8 text-base"
        >
          Take the 2-minute quiz
        </Link>
        <p className="mt-4 text-xs text-taupe/70 tracking-wide">
          Takes 2 min • Personalized routine • Save & share
        </p>
      </div>
    </section>
  );
}

/* ===================== TRUST SECTION ===================== */
function TrustSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current!.querySelectorAll('.trust-item'), {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const trustItems = [
    { icon: Leaf, label: 'Clean Botanicals', desc: 'No harsh chemicals' },
    { icon: Shield, label: 'Dermatologist Tested', desc: 'Safe for all skin' },
    { icon: Sparkles, label: 'African Sourced', desc: 'Ethical ingredients' },
    { icon: Droplets, label: 'Cruelty Free', desc: 'Never tested on animals' },
  ];

  return (
    <section ref={ref} className="w-full py-16 lg:py-20">
      <div className="px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {trustItems.map((item, i) => (
            <div
              key={i}
              className="trust-item flex flex-col items-center text-center p-6 rounded-2xl bg-white/40 backdrop-blur-sm border border-charcoal/5"
            >
              <item.icon className="w-6 h-6 text-sage mb-3" strokeWidth={1.5} />
              <span className="font-serif text-base text-charcoal">{item.label}</span>
              <span className="text-xs text-taupe mt-1">{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== PHILOSOPHY SECTION ===================== */
function PhilosophySection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current!.querySelector('.leaf-left'), {
        x: -200,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
      gsap.from(ref.current!.querySelector('.content-right'), {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative w-full py-20 lg:py-32 overflow-hidden">
      <div className="leaf-left absolute -left-12 top-8 w-48 md:w-64 lg:w-80 opacity-20 pointer-events-none">
        <img src="/images/leaf-left.jpg" alt="" className="w-full h-auto object-contain" />
      </div>
      <div className="px-6 lg:px-12">
        <div className="content-right ml-auto max-w-2xl lg:mr-16">
          <SectionHeader
            label="Our Philosophy"
            title="A simple skincare ritual, rooted in nature."
            subtitle="We start with clean botanicals—no heavy layers, no confusion. Just essentials that calm, hydrate, and protect. Take the quiz and meet your daily ritual."
          />
          <Link
            to="/assessment"
            className="inline-flex items-center gap-2 mt-8 text-sage font-medium text-sm hover:gap-3 transition-all"
          >
            Explore the ritual
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ===================== HOW IT WORKS SECTION ===================== */
function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current!.querySelectorAll('.step-card'), {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const steps = [
    { num: '01', title: 'Take the Quiz', desc: 'Answer a few questions about your skin goals and concerns.', icon: Sparkles },
    { num: '02', title: 'Get Matched', desc: 'Our system selects the perfect botanical blend for your routine.', icon: Droplets },
    { num: '03', title: 'Receive Your Ritual', desc: 'A personalized 4-step routine delivered to your door.', icon: Heart },
  ];

  return (
    <section ref={ref} className="w-full py-20 lg:py-28">
      <div className="px-6 lg:px-12">
        <SectionHeader
          label="How It Works"
          title="Three steps to your best skin"
          align="center"
          className="mb-16"
        />
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step) => (
            <div
              key={step.num}
              className="step-card glass-card p-8 text-center hover:shadow-lift transition-shadow duration-300"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-sage/10 flex items-center justify-center mb-5">
                <step.icon className="w-6 h-6 text-sage" strokeWidth={1.5} />
              </div>
              <span className="micro-label text-sage/60">Step {step.num}</span>
              <h3 className="font-serif text-xl mt-3 mb-2">{step.title}</h3>
              <p className="text-sm text-taupe leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== INGREDIENTS SECTION ===================== */
function IngredientsSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current!.querySelectorAll('.ingredient-item'), {
        y: 50,
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="w-full py-20 lg:py-28">
      <div className="px-6 lg:px-12">
        <SectionHeader
          label="Botanical Heritage"
          title="Rooted in African wisdom"
          subtitle="Our ingredients are sourced from the rich landscapes of Africa—each one chosen for centuries of proven efficacy."
          align="center"
          className="mb-16"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {ingredients.map((ing) => (
            <div
              key={ing.id}
              className="ingredient-item ingredient-card group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <img
                  src={ing.image}
                  alt={ing.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="micro-label text-white/70 text-[10px]">{ing.origin}</span>
                  <h3 className="font-serif text-2xl text-white mt-1">{ing.name}</h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {ing.benefits.slice(0, 2).map((b) => (
                      <span
                        key={b}
                        className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded-full backdrop-blur-sm"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== FEATURED PRODUCTS SECTION ===================== */
function FeaturedProductsSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current!.querySelectorAll('.product-item'), {
        y: 60,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const featured = products.slice(0, 4);

  return (
    <section ref={ref} className="w-full py-20 lg:py-28">
      <div className="px-6 lg:px-12">
        <div className="flex items-end justify-between mb-12">
          <SectionHeader
            label="The Collection"
            title="Featured essentials"
          />
          <Link
            to="/products"
            className="hidden sm:inline-flex items-center gap-2 text-sage font-medium text-sm hover:gap-3 transition-all"
          >
            View all
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {featured.map((product) => (
            <div key={product.id} className="product-item">
              <ProductCard product={product} variant="compact" />
            </div>
          ))}
        </div>
        <div className="sm:hidden mt-8 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sage font-medium text-sm"
          >
            View all products
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ===================== WELLNESS EDIT SECTION ===================== */
function WellnessEditSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current!.querySelector('.wellness-content'), {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
      gsap.from(ref.current!.querySelector('.wellness-image'), {
        x: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const articles = [
    { title: 'The African Botanical Guide', readTime: '5 min read' },
    { title: 'Understanding Your Skin Barrier', readTime: '4 min read' },
    { title: 'Morning vs Evening Routines', readTime: '3 min read' },
  ];

  return (
    <section ref={ref} className="w-full py-20 lg:py-28">
      <div className="px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          <div className="wellness-content">
            <SectionHeader
              label="Wellness Edit"
              title="Skincare wisdom from the source"
              subtitle="Explore our journal for expert advice, ingredient deep-dives, and ritual inspiration from African beauty traditions."
            />
            <div className="mt-8 space-y-4">
              {articles.map((article, i) => (
                <Link
                  key={i}
                  to="/wellness-edit"
                  className="flex items-center justify-between p-4 rounded-xl bg-white/50 border border-charcoal/5 hover:border-sage/30 hover:bg-white/80 transition-all group"
                >
                  <div>
                    <h4 className="font-serif text-base text-charcoal group-hover:text-sage transition-colors">
                      {article.title}
                    </h4>
                    <span className="text-xs text-taupe flex items-center gap-1 mt-1">
                      <Clock className="w-3 h-3" strokeWidth={1.5} />
                      {article.readTime}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-taupe group-hover:text-sage transition-colors" strokeWidth={1.5} />
                </Link>
              ))}
            </div>
            <Link
              to="/wellness-edit"
              className="inline-flex items-center gap-2 mt-8 text-sage font-medium text-sm hover:gap-3 transition-all"
            >
              Read the journal
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          </div>
          <div className="wellness-image relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="/images/ingredient-hibiscus.jpg"
                alt="Wellness editorial"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 glass-card p-5 max-w-[200px]">
              <div className="flex items-center gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-gold fill-gold" strokeWidth={0} />
                ))}
              </div>
              <p className="text-xs text-taupe leading-relaxed">
                "The best skincare decision I ever made. My skin has never felt this balanced."
              </p>
              <p className="text-xs font-medium mt-2">— Sarah M.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== BRAND STORY SECTION ===================== */
function BrandStorySection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current!.querySelector('.story-image'), {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
      gsap.from(ref.current!.querySelector('.story-content'), {
        x: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="w-full py-20 lg:py-28">
      <div className="px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          <div className="story-image relative order-2 lg:order-1">
            <div className="aspect-square rounded-2xl overflow-hidden">
              <img
                src="/images/ingredient-moringa.jpg"
                alt="Brand story"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-sage/10 flex items-center justify-center">
              <Leaf className="w-8 h-8 text-sage" strokeWidth={1.5} />
            </div>
          </div>
          <div className="story-content order-1 lg:order-2">
            <SectionHeader
              label="Our Story"
              title="Born from the earth, crafted with care"
              subtitle="Aïa was founded on a simple belief: that the most effective skincare comes from nature's own laboratory. We partner with farming communities across Africa to source potent botanicals, ensuring every ingredient tells a story of tradition, sustainability, and transformative beauty."
            />
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <span className="font-serif text-3xl text-sage">12+</span>
                <p className="text-sm text-taupe mt-1">African farming partnerships</p>
              </div>
              <div>
                <span className="font-serif text-3xl text-sage">100%</span>
                <p className="text-sm text-taupe mt-1">Ethically sourced ingredients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== BEAUTY JOURNAL SECTION ===================== */
function BeautyJournalSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current!.querySelectorAll('.journal-card'), {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const entries = [
    {
      image: '/images/ingredient-blackseed.jpg',
      category: 'Ingredients',
      title: 'The Power of Black Seed Oil in Modern Skincare',
      excerpt: 'Ancient Egyptian beauty secret meets contemporary science.',
      readTime: '6 min',
    },
    {
      image: '/images/product-serum.jpg',
      category: 'Rituals',
      title: 'Building Your Perfect Evening Skincare Ritual',
      excerpt: 'A step-by-step guide to winding down with intention.',
      readTime: '4 min',
    },
    {
      image: '/images/ingredient-canola.jpg',
      category: 'Sustainability',
      title: 'From Farm to Face: Our Sourcing Journey',
      excerpt: 'How we partner with African farming communities.',
      readTime: '5 min',
    },
  ];

  return (
    <section ref={ref} className="w-full py-20 lg:py-28">
      <div className="px-6 lg:px-12">
        <div className="flex items-end justify-between mb-12">
          <SectionHeader
            label="Beauty Journal"
            title="Latest from our world"
          />
          <Link
            to="/wellness-edit"
            className="hidden sm:inline-flex items-center gap-2 text-sage font-medium text-sm hover:gap-3 transition-all"
          >
            All articles
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {entries.map((entry, i) => (
            <Link
              key={i}
              to="/wellness-edit"
              className="journal-card group"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-2xl mb-4">
                <img
                  src={entry.image}
                  alt={entry.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center gap-3 mb-2">
                <span className="micro-label text-sage text-[10px]">{entry.category}</span>
                <span className="text-[10px] text-taupe flex items-center gap-1">
                  <BookOpen className="w-3 h-3" strokeWidth={1.5} />
                  {entry.readTime}
                </span>
              </div>
              <h3 className="font-serif text-xl group-hover:text-sage transition-colors">
                {entry.title}
              </h3>
              <p className="text-sm text-taupe mt-2 leading-relaxed">{entry.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== CTA SECTION ===================== */
function CTASection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current!.querySelector('.cta-card'), {
        y: 50,
        opacity: 0,
        scale: 0.97,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="w-full py-20 lg:py-28">
      <div className="px-6 lg:px-12">
        <div className="cta-card glass-card max-w-3xl mx-auto text-center p-10 md:p-16">
          <h2 className="font-serif text-charcoal">Begin your ritual today</h2>
          <p className="mt-4 text-taupe max-w-md mx-auto leading-relaxed">
            Take our 2-minute quiz and discover a personalized skincare routine crafted from Africa's most potent botanicals.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link
              to="/assessment"
              className="pill-button pill-button-primary"
            >
              Take the quiz
            </Link>
            <Link
              to="/products"
              className="pill-button pill-button-secondary"
            >
              Shop collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
