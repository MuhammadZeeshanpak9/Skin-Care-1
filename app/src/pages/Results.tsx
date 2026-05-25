import { useRef, useEffect } from 'react';
import { Link } from 'react-router';
import { Download, Link as LinkIcon, Check, ShoppingBag } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BotanicalBackground from '@/components/layout/BotanicalBackground';
import ProductCard from '@/components/shared/ProductCard';
import SectionHeader from '@/components/shared/SectionHeader';
import { routineProducts } from '@/data/products';
import { useStore } from '@/store';

gsap.registerPlugin(ScrollTrigger);

export default function Results() {
  const { quiz } = useStore();
  const resultsRef = useRef<HTMLDivElement>(null);
  const routineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!resultsRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(resultsRef.current!.querySelector('.results-card'), {
        x: 60,
        opacity: 0,
        rotation: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: resultsRef.current, start: 'top 75%' },
      });
      gsap.from(resultsRef.current!.querySelector('.leaf-decor'), {
        x: -80,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: resultsRef.current, start: 'top 75%' },
      });
    }, resultsRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!routineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(routineRef.current!.querySelectorAll('.routine-item'), {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: routineRef.current, start: 'top 80%' },
      });
    }, routineRef);
    return () => ctx.revert();
  }, []);

  const goalAnswer = quiz.answers.find((a) => a.step === 1);
  const goal = goalAnswer
    ? typeof goalAnswer.answer === 'string'
      ? goalAnswer.answer
      : goalAnswer.answer[0]
    : 'calm';

  const goalMap: Record<string, { title: string; desc: string }> = {
    calm: {
      title: 'Calm & Soothe',
      desc: 'Based on your goal to calm and soothe, we have selected a gentle, barrier-first routine with calming botanicals and lightweight hydration.',
    },
    brighten: {
      title: 'Brighten & Even Tone',
      desc: 'Based on your goal to brighten, we have selected a radiance-boosting routine with hibiscus and vitamin-rich botanicals.',
    },
    hydrate: {
      title: 'Hydrate & Strengthen',
      desc: 'Based on your goal to hydrate, we have selected a moisture-locking routine with moringa and barrier-repairing ingredients.',
    },
  };

  const currentGoal = goalMap[goal] || goalMap.calm;

  const bullets = [
    'Cream cleanser + soft cloth',
    'Calming toner mist',
    'Barrier serum + lightweight moisturizer',
    'Daily SPF (when needed)',
  ];

  return (
    <div className="relative min-h-screen">
      <BotanicalBackground />
      <Navbar />

      <main className="relative z-10 pt-24 pb-16">
        {/* Results Note Section */}
        <section ref={resultsRef} className="w-full py-16 lg:py-24">
          <div className="px-6 lg:px-12">
            <div className="relative max-w-5xl mx-auto flex flex-col lg:flex-row items-start gap-12">
              {/* Leaf decoration */}
              <div className="leaf-decor hidden lg:block absolute -left-32 top-0 w-56 h-72 opacity-20 pointer-events-none">
                <img src="/images/leaf-left.jpg" alt="" className="w-full h-full object-contain" />
              </div>

              <div className="results-card glass-card flex-1 p-8 md:p-12 lg:ml-24">
                <SectionHeader
                  label="Your Personal Ritual"
                  title={currentGoal.title}
                />
                {quiz.email && (
                  <p className="text-xs text-taupe mt-2">Created for {quiz.email}</p>
                )}
                <p className="mt-4 text-taupe leading-relaxed">{currentGoal.desc}</p>

                <ul className="mt-6 space-y-3">
                  {bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-sage/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-sage" strokeWidth={2} />
                      </div>
                      <span className="text-sm text-charcoal">{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3 mt-8">
                  <button className="pill-button pill-button-primary text-sm">
                    <Download className="w-4 h-4 mr-2" strokeWidth={1.5} />
                    Save as PDF
                  </button>
                  <button className="pill-button pill-button-secondary text-sm">
                    <LinkIcon className="w-4 h-4 mr-2" strokeWidth={1.5} />
                    Copy link
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Routine Line-up Section */}
        <section ref={routineRef} className="w-full py-16 lg:py-20">
          <div className="px-6 lg:px-12">
            <SectionHeader
              label="Your Daily Line-Up"
              title="A 4-step routine designed for you"
              subtitle="A complete routine designed to fit your mornings and wind-downs."
              align="center"
              className="mb-12"
            />
            <div className="max-w-3xl mx-auto space-y-5">
              {routineProducts.map((product) => (
                <div key={product.id} className="routine-item">
                  <ProductCard product={product} variant="routine" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Shop CTA */}
        <section className="w-full py-16">
          <div className="px-6 lg:px-12">
            <div className="glass-card max-w-2xl mx-auto text-center p-10">
              <ShoppingBag className="w-8 h-8 text-sage mx-auto mb-4" strokeWidth={1.5} />
              <h2 className="font-serif text-charcoal">Shop your full routine</h2>
              <p className="mt-3 text-taupe text-sm">
                Swap a step if you like—your ritual stays connected.
              </p>
              <Link
                to="/products"
                className="pill-button pill-button-primary mt-6"
              >
                Shop the collection
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
