export interface QuizStep {
  step: number;
  question: string;
  subtitle?: string;
  options: QuizOption[];
  multiSelect?: boolean;
  maxSelect?: number;
}

export interface QuizOption {
  value: string;
  label: string;
  description?: string;
}

export const quizSteps: QuizStep[] = [
  {
    step: 1,
    question: "What's your main skin goal?",
    subtitle: 'Choose one to start.',
    options: [
      { value: 'calm', label: 'Calm & soothe', description: 'Reduce redness and irritation' },
      { value: 'brighten', label: 'Brighten & even tone', description: 'Fade dark spots and dullness' },
      { value: 'hydrate', label: 'Hydrate & strengthen', description: 'Plump and reinforce barrier' },
    ],
  },
  {
    step: 2,
    question: 'Your top concerns?',
    subtitle: 'Select up to two.',
    multiSelect: true,
    maxSelect: 2,
    options: [
      { value: 'redness', label: 'Redness' },
      { value: 'darkspots', label: 'Dark spots' },
      { value: 'finelines', label: 'Fine lines' },
      { value: 'breakouts', label: 'Breakouts' },
    ],
  },
  {
    step: 3,
    question: 'How does your skin feel by midday?',
    options: [
      { value: 'dry', label: 'Dry / tight', description: 'Needs moisture' },
      { value: 'oily', label: 'Oily / shiny', description: 'Excess sebum' },
      { value: 'combination', label: 'Combination', description: 'Oily T-zone, dry cheeks' },
      { value: 'balanced', label: 'Balanced', description: 'Comfortable all day' },
    ],
  },
  {
    step: 4,
    question: 'When do you want to care for your skin?',
    options: [
      { value: 'morning', label: 'Morning ritual', description: 'Start the day fresh' },
      { value: 'evening', label: 'Evening wind-down', description: 'Relax before bed' },
      { value: 'both', label: 'Both', description: 'Complete routine' },
    ],
  },
  {
    step: 5,
    question: "What's your comfortable range for a full routine?",
    options: [
      { value: 'under75', label: 'Under $75', description: 'Essentials only' },
      { value: '75to150', label: '$75–$150', description: 'Complete routine' },
      { value: '150plus', label: '$150+', description: 'Premium experience' },
    ],
  },
  {
    step: 6,
    question: 'Which textures do you prefer?',
    options: [
      { value: 'lightweight', label: 'Lightweight / fast-absorbing', description: 'No residue feel' },
      { value: 'rich', label: 'Rich / comforting', description: 'Nourishing layer' },
      { value: 'nopref', label: 'No preference', description: 'Open to either' },
    ],
  },
  {
    step: 7,
    question: 'Anything else?',
    subtitle: 'Add extras to your routine.',
    options: [
      { value: 'face', label: 'Face only', description: 'Keep it simple' },
      { value: 'facebody', label: 'Face + body', description: 'Head-to-toe care' },
      { value: 'spftreat', label: 'Add SPF & treatments', description: 'Maximum protection' },
    ],
  },
];
