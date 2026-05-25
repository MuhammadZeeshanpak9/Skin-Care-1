import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '@/components/layout/Navbar';
import BotanicalBackground from '@/components/layout/BotanicalBackground';
import { quizSteps } from '@/data/quiz';
import { useStore } from '@/store';
import type { QuizOption } from '@/data/quiz';

gsap.registerPlugin(ScrollTrigger);

export default function Assessment() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string | string[]>>({});
  const [email, setEmail] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { setQuizAnswer, setQuizEmail, completeQuiz } = useStore();

  const currentStepData = quizSteps.find((s) => s.step === currentStep);

  const handleSelect = useCallback(
    (value: string) => {
      if (!currentStepData) return;

      if (currentStepData.multiSelect) {
        const current = (selectedAnswers[currentStep] as string[]) || [];
        const maxSelect = currentStepData.maxSelect || 2;

        if (current.includes(value)) {
          setSelectedAnswers((prev) => ({
            ...prev,
            [currentStep]: current.filter((v) => v !== value),
          }));
        } else if (current.length < maxSelect) {
          setSelectedAnswers((prev) => ({
            ...prev,
            [currentStep]: [...current, value],
          }));
        }
      } else {
        setSelectedAnswers((prev) => ({ ...prev, [currentStep]: value }));
      }
    },
    [currentStep, currentStepData, selectedAnswers]
  );

  const isSelected = useCallback(
    (value: string) => {
      const answer = selectedAnswers[currentStep];
      if (Array.isArray(answer)) return answer.includes(value);
      return answer === value;
    },
    [currentStep, selectedAnswers]
  );

  const canProceed = useCallback(() => {
    const answer = selectedAnswers[currentStep];
    if (Array.isArray(answer)) return answer.length > 0;
    return !!answer;
  }, [currentStep, selectedAnswers]);

  const handleNext = useCallback(() => {
    if (!canProceed()) return;

    // Save answer to store
    if (currentStepData) {
      setQuizAnswer({
        step: currentStep,
        question: currentStepData.question,
        answer: selectedAnswers[currentStep],
      });
    }

    if (currentStep < 7) {
      // Animate transition
      if (containerRef.current) {
        gsap.to(containerRef.current.querySelector('.quiz-content'), {
          x: -100,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
          onComplete: () => {
            setCurrentStep((s) => s + 1);
            gsap.fromTo(
              containerRef.current!.querySelector('.quiz-content'),
              { x: 100, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }
            );
          },
        });
      } else {
        setCurrentStep((s) => s + 1);
      }
    } else {
      // Last step - go to processing
      setQuizEmail(email);
      setIsProcessing(true);

      // Simulate processing
      setTimeout(() => {
        setIsProcessing(false);
        setIsComplete(true);
        completeQuiz();
      }, 2500);
    }
  }, [canProceed, currentStep, currentStepData, email, selectedAnswers, setQuizAnswer, setQuizEmail, completeQuiz]);

  const handleBack = useCallback(() => {
    if (currentStep > 1) {
      if (containerRef.current) {
        gsap.to(containerRef.current.querySelector('.quiz-content'), {
          x: 100,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
          onComplete: () => {
            setCurrentStep((s) => s - 1);
            gsap.fromTo(
              containerRef.current!.querySelector('.quiz-content'),
              { x: -100, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }
            );
          },
        });
      } else {
        setCurrentStep((s) => s - 1);
      }
    }
  }, [currentStep]);

  // Entrance animation
  useEffect(() => {
    if (containerRef.current) {
      gsap.from(containerRef.current.querySelector('.quiz-content'), {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2,
      });
    }
  }, []);

  if (isComplete) {
    return (
      <div className="relative min-h-screen">
        <BotanicalBackground />
        <Navbar />
        <main className="relative z-10 min-h-screen flex items-center justify-center px-6">
          <div className="glass-card max-w-lg w-full text-center p-10 md:p-14">
            <div className="w-16 h-16 mx-auto rounded-full bg-sage/10 flex items-center justify-center mb-6">
              <Check className="w-8 h-8 text-sage" strokeWidth={1.5} />
            </div>
            <h2 className="font-serif text-charcoal">Your ritual is ready</h2>
            <p className="mt-4 text-taupe leading-relaxed">
              Based on your answers, we've crafted a personalized routine with the perfect botanicals for your skin.
            </p>
            <button
              onClick={() => navigate('/results')}
              className="pill-button pill-button-primary mt-8"
            >
              See my results
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (isProcessing) {
    return (
      <div className="relative min-h-screen">
        <BotanicalBackground />
        <Navbar />
        <main className="relative z-10 min-h-screen flex items-center justify-center px-6">
          <div className="glass-card max-w-lg w-full text-center p-10 md:p-14">
            <div className="w-12 h-1 bg-charcoal/10 rounded-full mx-auto mb-8 overflow-hidden">
              <div className="h-full bg-sage rounded-full animate-pulse" style={{ width: '60%' }} />
            </div>
            <h2 className="font-serif text-charcoal">Designing your ritual...</h2>
            <p className="mt-3 text-sm text-taupe">
              Matching botanicals to your goals, concerns, and daily rhythm.
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <BotanicalBackground />
      <Navbar />
      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-24">
        <div ref={containerRef} className="w-full max-w-2xl">
          {/* Step indicator */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              {currentStep > 1 && (
                <button
                  onClick={handleBack}
                  className="w-9 h-9 rounded-full border border-charcoal/15 flex items-center justify-center text-charcoal/60 hover:text-sage hover:border-sage transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                </button>
              )}
              <span className="micro-label text-taupe">
                Step {currentStep} of {quizSteps.length}
              </span>
            </div>
            <span className="text-xs text-taupe/60">
              {Math.round((currentStep / quizSteps.length) * 100)}%
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-0.5 bg-charcoal/10 rounded-full mb-10 overflow-hidden">
            <div
              className="h-full bg-sage rounded-full transition-all duration-500 ease-out"
              style={{ width: `${(currentStep / quizSteps.length) * 100}%` }}
            />
          </div>

          {/* Quiz Content */}
          {currentStepData && (
            <div className="quiz-content">
              <h2 className="font-serif text-charcoal text-center mb-3">
                {currentStepData.question}
              </h2>
              {currentStepData.subtitle && (
                <p className="text-center text-sm text-taupe mb-8">{currentStepData.subtitle}</p>
              )}

              <div
                className={`grid gap-3 mt-8 ${
                  currentStepData.options.length <= 3
                    ? 'grid-cols-1 sm:grid-cols-3'
                    : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {currentStepData.options.map((option: QuizOption) => (
                  <button
                    key={option.value}
                    onClick={() => handleSelect(option.value)}
                    className={`quiz-option text-left ${
                      isSelected(option.value) ? 'selected' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors mt-0.5 ${
                          isSelected(option.value)
                            ? 'border-sage bg-sage'
                            : 'border-charcoal/25'
                        }`}
                      >
                        {isSelected(option.value) && (
                          <Check className="w-3 h-3 text-white" strokeWidth={2.5} />
                        )}
                      </div>
                      <div>
                        <span className="font-medium text-charcoal text-sm">{option.label}</span>
                        {option.description && (
                          <p className="text-xs text-taupe mt-0.5">{option.description}</p>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Email field on last step */}
              {currentStep === 7 && (
                <div className="mt-8 space-y-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com (optional)"
                    className="w-full h-13 px-5 py-3.5 rounded-2xl border border-charcoal/15 bg-white/50 text-sm placeholder:text-taupe/50 focus:outline-none focus:border-sage/50 transition-colors"
                  />
                  <label className="flex items-center gap-2 text-xs text-taupe cursor-pointer">
                    <input type="checkbox" className="rounded border-charcoal/25" />
                    Get tips + new drops (optional)
                  </label>
                </div>
              )}

              {/* Next button */}
              <div className="mt-8 text-center">
                <button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className={`pill-button text-sm ${
                    canProceed()
                      ? 'pill-button-primary'
                      : 'bg-charcoal/10 text-charcoal/40 cursor-not-allowed'
                  }`}
                >
                  {currentStep === 7 ? 'See my routine' : 'Continue'}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
