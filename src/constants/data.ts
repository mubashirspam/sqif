import type {
  NavLink,
  Service,
  Testimonial,
  ContactCard,
  StatItem,
  HowItWorksStep,
  FAQItem,
  PricingPlan,
  TrustedCompany,
} from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const ROTATING_PHRASES: string[] = [
  "Master interviews",
  "Ace interviews",
  "Transform careers",
  "Build resumes",
  "Connect experts",
];

export const SERVICES: Service[] = [
  {
    title: "Mock Interviews",
    description:
      "Practice with AI-powered mock interviews tailored to your industry and role.",
    points: ["Real-time feedback", "Industry-specific questions", "Performance analytics"],
    icon: "🎯",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Resume Building",
    description:
      "Professional resume templates and AI-powered optimization suggestions.",
    points: ["ATS-optimized templates", "Keyword optimization", "Expert review"],
    icon: "📄",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Profile Enhancement",
    description:
      "Boost your social media presence and professional visibility with guided strategy.",
    points: ["LinkedIn optimization", "Portfolio building", "Personal branding"],
    icon: "✨",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Expert Guidance",
    description:
      "Get personalized advice from industry experts and hiring managers.",
    points: ["1-on-1 sessions", "Career roadmaps", "Industry insights"],
    icon: "🧭",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "SQIF revolutionized my interview prep. The AI feedback was spot-on and helped me land my dream role in just 3 weeks.",
    name: "Briana Patton",
    role: "Operations Manager",
  },
  {
    quote:
      "The mock interviews felt incredibly real. My confidence skyrocketed and the coaching was exceptional throughout.",
    name: "Bilal Ahmed",
    role: "IT Manager",
  },
  {
    quote:
      "The support team guided me through every step. Their personalized approach made all the difference in my job search.",
    name: "Saman Malik",
    role: "Customer Support Lead",
  },
  {
    quote:
      "SQIF's resume builder and LinkedIn optimization got me 5x more recruiter views. Highly recommend to anyone job hunting.",
    name: "Omar Raza",
    role: "CEO",
  },
  {
    quote:
      "The expert mentorship sessions gave me clarity on my career path. I went from confused to confident in weeks.",
    name: "Zainab Hussain",
    role: "Project Manager",
  },
  {
    quote:
      "Structured preparation plans and real-time analytics helped me track my progress and improve consistently.",
    name: "Aliza Khan",
    role: "Business Analyst",
  },
];

export const ABOUT_FEATURES: string[] = [
  "Personalized Approach",
  "Industry Experts",
  "Proven Success",
  "Community Support",
];

export const CONTACT_CARDS: ContactCard[] = [
  {
    title: "Email Us",
    value: "support@sqif.org",
    href: "mailto:support@sqif.org",
    icon: "📧",
  },
  {
    title: "Call Us",
    value: "+91 8075104847",
    href: "tel:+918075104847",
    icon: "📞",
  },
  {
    title: "WhatsApp",
    value: "+91 8075104847",
    href: "https://wa.me/918075104847",
    icon: "💬",
  },
];

export const STATS: StatItem[] = [
  { value: "10,000+", label: "Mock Interviews Completed" },
  { value: "92%", label: "Offer Conversion Rate" },
  { value: "500+", label: "Expert Mentors" },
  { value: "4.9/5", label: "Average Rating" },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: 1,
    title: "Create Your Profile",
    description:
      "Sign up and tell us about your target role, industry, and experience level. Our AI builds a personalized preparation roadmap.",
    icon: "👤",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80",
  },
  {
    step: 2,
    title: "Practice with AI",
    description:
      "Take realistic mock interviews powered by AI. Get instant feedback on your answers, body language, and communication style.",
    icon: "🤖",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
  },
  {
    step: 3,
    title: "Get Expert Coaching",
    description:
      "Book 1-on-1 sessions with industry mentors who review your performance and share insider tips for your target companies.",
    icon: "🎓",
    image: "https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?auto=format&fit=crop&w=800&q=80",
  },
  {
    step: 4,
    title: "Land Your Dream Job",
    description:
      "Walk into your real interview with confidence. Our candidates see a 92% offer conversion rate after completing the program.",
    icon: "🚀",
    image: "https://images.unsplash.com/photo-1560472355-536de3962603?auto=format&fit=crop&w=800&q=80",
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "How does the AI mock interview work?",
    answer:
      "Our AI simulates real interview scenarios using natural language processing. It asks role-specific questions, analyzes your responses in real-time, evaluates your tone and confidence, and provides detailed feedback with improvement suggestions after each session.",
  },
  {
    question: "Can I choose my industry and role for practice?",
    answer:
      "Absolutely. SQIF covers 50+ industries and 200+ roles. When you create your profile, you select your target position and we customize every mock interview, question bank, and coaching session to match your specific career goals.",
  },
  {
    question: "What makes SQIF different from other interview prep platforms?",
    answer:
      "SQIF combines AI-powered practice with real human expert mentorship. Unlike pure AI tools, you get 1-on-1 sessions with hiring managers from top companies. Unlike pure coaching, you get unlimited AI practice sessions available 24/7.",
  },
  {
    question: "How quickly can I see results?",
    answer:
      "Most candidates report significant confidence improvement within the first week. On average, our users land interviews within 2-3 weeks and receive offers within 4-6 weeks of starting the program.",
  },
  {
    question: "Is there a free trial available?",
    answer:
      "Yes! Our Starter plan is completely free and includes 3 AI mock interviews, basic feedback reports, and access to our community. No credit card required to get started.",
  },
  {
    question: "Can I get a refund if I'm not satisfied?",
    answer:
      "We offer a 14-day money-back guarantee on all paid plans. If you're not completely satisfied with your experience, contact our support team for a full refund — no questions asked.",
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "Perfect for exploring what SQIF has to offer.",
    features: [
      "3 AI mock interviews",
      "Basic feedback reports",
      "Community access",
      "Resume templates",
      "Email support",
    ],
    featured: false,
    cta: "Get Started Free",
  },
  {
    name: "Professional",
    price: "₹1,499",
    period: "/month",
    description: "Everything you need to land your dream job.",
    features: [
      "Unlimited AI mock interviews",
      "Advanced analytics dashboard",
      "2 expert coaching sessions/month",
      "Resume & LinkedIn optimization",
      "Priority support",
      "Interview question bank",
      "Performance tracking",
    ],
    featured: true,
    cta: "Start Pro Trial",
  },
  {
    name: "Enterprise",
    price: "₹3,999",
    period: "/month",
    description: "For teams and organizations hiring at scale.",
    features: [
      "Everything in Professional",
      "Unlimited expert coaching",
      "Custom question banks",
      "Team analytics & reporting",
      "Dedicated account manager",
      "API access",
      "White-label options",
    ],
    featured: false,
    cta: "Contact Sales",
  },
];

export const TRUSTED_COMPANIES: TrustedCompany[] = [
  { name: "Google" },
  { name: "Microsoft" },
  { name: "Amazon" },
  { name: "Meta" },
  { name: "Apple" },
  { name: "Netflix" },
  { name: "Spotify" },
  { name: "Uber" },
  { name: "Airbnb" },
  { name: "Stripe" },
];
