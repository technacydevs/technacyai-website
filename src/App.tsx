import React, { useState, useEffect, useRef, useId } from 'react';
import {
  Bot,
  MessageSquare,
  PhoneCall,
  TrendingUp,
  Headphones,
  Search,
  Megaphone,
  Calculator,
  Settings,
  GraduationCap,
  Briefcase,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  Clock,
  Globe,
  Users,
  ShieldCheck,
  Building2,
  School,
  ShoppingBag,
  Stethoscope,
  Landmark,
  Home as HomeIcon,
  Utensils,
  Truck,
  Plus,
  X,
  Send,
  Sparkles,
  Check,
  CheckCheck,
  Mail,
  MapPin,
  ExternalLink,
  Award,
  Layers,
  AlertCircle,
  Play,
  Pause,
  RotateCcw,
  Video,
  Share2,
  Calendar,
  PenTool,
  Code2,
  FileText,
  Trash2,
  Lock,
  Target,
  Eye,
  Zap,
  HeartHandshake,
  Star,
} from 'lucide-react';

// ============================================================================
// BRAND SYSTEM, HELPERS & DATA (AUSTIN AS FRONT DESK, 10 AI WORKERS, TUTOR)
// ============================================================================
const BRAND = {
  name: 'Technacy AI',
  motto: "Solving tomorrow's problems today",
  whatsappNumber: '+234 816 219 2445',
  whatsappRaw: '2348162192445',
  email: 'Support@gmail.com',
  location: '7 James Robertson, Surulere, Lagos, Nigeria',
  iconSrc: '/logo/technacy-ai-icon.png',
  fullLogoSrc: '/logo/technacy-ai-logo-black.png',
};

function getWhatsAppUrl(text = 'Hi Technacy AI') {
  return `https://wa.me/${BRAND.whatsappRaw}?text=${encodeURIComponent(text)}`;
}

function formatNaira(amount) {
  return `₦${Number(amount).toLocaleString('en-NG')}`;
}

// ============================================================================
// DATA: 10 AI WORKERS, TECHNACY TUTOR, CUSTOM DEV, SCENARIOS & FAQS
// ============================================================================
const WORKER_FILTER_GROUPS = [
  'All',
  'Sales & Leads',
  'Support & Ops',
  'Executive & Training',
];

const AI_WORKERS = [
  {
    id: 'austin',
    name: 'Austin',
    role: 'Front Desk & Client Onboarding',
    filterGroup: 'Executive & Training',
    icon: Briefcase,
    isFreeForClients: true,
    monthly: 0,
    quarterly: 0,
    annual: 0,
    summary: 'Greets new visitors, explains Technacy AI plans, and onboards clients smoothly on WhatsApp.',
    features: [
      'Guides new clients through onboarding',
      'Answers common questions about services',
      'Routes requests to the right team member',
    ],
  },
  {
    id: 'personal-assistant',
    name: 'AI Personal Assistant',
    role: 'Reminders, Calendar & Tasks',
    filterGroup: 'Executive & Training',
    icon: Calendar,
    monthly: 9900,
    quarterly: 26700,
    annual: 99000,
    summary: 'Keeps your daily schedule, reminders, and personal tasks organized directly on WhatsApp.',
    features: [
      'Automated task and meeting reminders',
      'Daily agenda summaries',
      'Simple follow-up tracking',
    ],
  },
  {
    id: 'content-creator',
    name: 'AI Content Creator',
    role: 'Posts, Captions & Scripts',
    filterGroup: 'Sales & Leads',
    icon: PenTool,
    monthly: 9900,
    quarterly: 26700,
    annual: 99000,
    summary: 'Writes engaging social media posts, captions, and short video scripts tailored to your brand.',
    features: [
      'Captions and hook ideas on demand',
      'Short-form video and ad scripts',
      'Consistent brand tone',
    ],
  },
  {
    id: 'website-support',
    name: 'AI Website Support Agent',
    role: 'Visitor Questions & Lead Capture',
    filterGroup: 'Support & Ops',
    icon: Globe,
    monthly: 14900,
    quarterly: 40200,
    annual: 149000,
    summary: 'Answers website visitor questions, captures leads, books demos, and hands off to WhatsApp.',
    features: [
      '24/7 website visitor assistance',
      'Lead capture and demo booking',
      'Seamless WhatsApp handoff',
    ],
  },
  {
    id: 'receptionist',
    name: 'AI Receptionist',
    role: 'Bookings & Customer Replies',
    filterGroup: 'Support & Ops',
    icon: PhoneCall,
    monthly: 19900,
    quarterly: 53700,
    annual: 199000,
    summary: 'Handles customer inquiries, shares business hours, and schedules bookings on WhatsApp.',
    features: [
      'Answers FAQs and pricing inquiries',
      'Books and confirms appointments',
      'Available 24/7 on WhatsApp',
    ],
  },
  {
    id: 'business-assistant',
    name: 'AI Business Assistant',
    role: 'Operations, Reports & Follow-up',
    filterGroup: 'Support & Ops',
    icon: Settings,
    monthly: 19900,
    quarterly: 53700,
    annual: 199000,
    summary: 'Supports daily operations, prepares concise summaries, and handles routine follow-ups.',
    features: [
      'Operational task coordination',
      'Structured status reports',
      'Client and staff follow-up reminders',
    ],
  },
  {
    id: 'sales-agent',
    name: 'AI Sales Agent',
    role: 'Follow-up, Pricing & Closing',
    filterGroup: 'Sales & Leads',
    icon: TrendingUp,
    monthly: 24900,
    quarterly: 67200,
    annual: 249000,
    summary: 'Shares pricing, handles common objections, follows up with prospects, and helps close sales.',
    features: [
      'Clear pricing and offer presentation',
      'Persistent WhatsApp lead follow-up',
      'Guides prospects toward checkout or booking',
    ],
  },
  {
    id: 'social-media-manager',
    name: 'AI Social Media Manager',
    role: 'Plan, Schedule & Reply',
    filterGroup: 'Sales & Leads',
    icon: Share2,
    monthly: 29900,
    quarterly: 80700,
    annual: 299000,
    summary: 'Plans content calendars, schedules posts, and helps manage audience replies consistently.',
    features: [
      'Weekly and monthly content planning',
      'Post scheduling workflows',
      'Audience comment and DM replies',
    ],
  },
  {
    id: 'lead-generator',
    name: 'AI Lead Generator',
    role: 'Find & Qualify Leads',
    filterGroup: 'Sales & Leads',
    icon: Search,
    monthly: 29900,
    quarterly: 80700,
    annual: 299000,
    summary: 'Identifies potential prospects, asks qualifying questions, and organizes warm leads for sales.',
    features: [
      'Prospect discovery and organization',
      'Automated lead qualification',
      'Warm lead handoff to WhatsApp',
    ],
  },
  {
    id: 'video-editor',
    name: 'AI Video Editor',
    role: 'Captions, Cuts & Short Videos',
    filterGroup: 'Executive & Training',
    icon: Video,
    monthly: 39900,
    quarterly: 107700,
    annual: 399000,
    summary: 'Turns raw footage into polished short-form videos with clean cuts and readable captions.',
    features: [
      'Dynamic captions and subtitles',
      'Trimmed highlights for reels and shorts',
      'Ready-to-post vertical formats',
    ],
  },
];

const TECHNACY_TUTOR_PLANS = [
  {
    id: 'primary',
    tier: 'Primary',
    audience: 'Primary School Learners',
    priceMonthly: 2000,
    popular: false,
    description: 'Simple, step-by-step homework help and foundational practice on WhatsApp.',
    features: [
      'Easy-to-understand explanations',
      'Homework guidance and quizzes',
      'English, Pidgin, and French support',
    ],
  },
  {
    id: 'secondary',
    tier: 'Secondary',
    audience: 'Secondary School Students',
    priceMonthly: 3500,
    popular: true,
    description: 'Exam prep, subject breakdowns, and guided revision directly inside WhatsApp.',
    features: [
      'Step-by-step math and science help',
      'Practice questions and revision plans',
      'Available 24/7 before exams',
    ],
  },
  {
    id: 'university',
    tier: 'University',
    audience: 'Undergraduate & Postgraduate',
    priceMonthly: 5500,
    popular: false,
    description: 'Research outlines, concept breakdowns, and study summaries for higher education.',
    features: [
      'Complex topic simplification',
      'Structured study notes and outlines',
      'Exam readiness quizzes',
    ],
  },
  {
    id: 'educator',
    tier: 'Educator',
    audience: 'Teachers & Tutors',
    priceMonthly: 7500,
    popular: false,
    description: 'Save hours on lesson notes, quiz generation, and classroom preparation.',
    features: [
      'Fast lesson plan drafting',
      'Assessment and worksheet creation',
      'Student explanation templates',
    ],
  },
];

const CUSTOM_DEV_TIERS = [
  {
    title: 'Simple Automation / AI Agent',
    range: '₦200,000 – ₦500,000',
    featured: false,
    description: 'Targeted workflow automation or a custom-trained WhatsApp AI agent for your business.',
    highlights: [
      'Discovery call and workflow mapping',
      'Custom prompts and business knowledge',
      '50% deposit to start, 50% on delivery',
    ],
  },
  {
    title: 'Website / Web App / Business System',
    range: '₦500,000 – ₦1,000,000',
    featured: true,
    description: 'Modern responsive websites, client portals, or internal business management apps.',
    highlights: [
      'Mobile and desktop responsive UI',
      'WhatsApp and form integrations',
      '50% deposit to start, 50% on delivery',
    ],
  },
  {
    title: 'Full SaaS / Custom Platform',
    range: '₦1,000,000 – ₦2,000,000+',
    featured: false,
    description: 'End-to-end multi-user SaaS products, custom dashboards, and advanced AI platforms.',
    highlights: [
      'Full-stack architecture and APIs',
      'Scalable billing and user accounts',
      '50% deposit to start, 50% on delivery',
    ],
  },
];

const CONVERSATION_SCENARIOS = [
  {
    id: 'austin',
    label: 'Austin Onboarding',
    agent: 'Austin',
    role: 'Front Desk & Onboarding',
    whatsappText: 'Hi Austin, I want to onboard my business with Technacy AI',
    messages: {
      EN: [
        { from: 'user', text: 'Hello, I run a shortlet business in Lagos. How do we start?', time: '09:14' },
        { from: 'ai', text: 'Welcome! I am Austin, Front Desk & Onboarding at Technacy AI. For shortlets, most teams start with our AI Receptionist to handle bookings and inquiries.', time: '09:14' },
        { from: 'user', text: 'Okay, how much is the AI Receptionist?', time: '09:15' },
        { from: 'ai', text: 'It is ₦19,900/month, ₦53,700 quarterly (10% off), or ₦199,000 annually (2 months free). Would you like to book a free demo on WhatsApp?', time: '09:15' },
      ],
      PID: [
        { from: 'user', text: 'Abeg I get shortlet business for Lagos. How we go start?', time: '09:14' },
        { from: 'ai', text: 'Welcome! Na Austin be this for Technacy AI. For shortlet, AI Receptionist go help you reply customers and book room well.', time: '09:14' },
        { from: 'user', text: 'How much be AI Receptionist?', time: '09:15' },
        { from: 'ai', text: 'Na ₦19,900 per month, ₦53,700 for 3 months (10% off), or ₦199,000 per year (2 months free). You wan book free demo on WhatsApp?', time: '09:15' },
      ],
      FR: [
        { from: 'user', text: 'Bonjour, je gère des appartements meublés à Lagos. Comment commencer ?', time: '09:14' },
        { from: 'ai', text: 'Bienvenue ! Je suis Austin, accueil et intégration chez Technacy AI. Notre Réceptionniste IA gère vos réservations et réponses clients.', time: '09:14' },
        { from: 'user', text: 'Quel est le tarif du Réceptionniste IA ?', time: '09:15' },
        { from: 'ai', text: '19 900 ₦/mois, 53 700 ₦/trimestre (-10 %) ou 199 000 ₦/an (2 mois offerts). Souhaitez-vous une démo gratuite sur WhatsApp ?', time: '09:15' },
      ],
    },
    quickReplies: {
      EN: ['See Worker Pricing', 'Book a Free Demo'],
      PID: ['See Price List', 'Book Free Demo'],
      FR: ['Voir les tarifs', 'Réserver une démo'],
    },
  },
  {
    id: 'receptionist',
    label: 'AI Receptionist',
    agent: 'AI Receptionist',
    role: 'Bookings & Replies',
    whatsappText: 'Hi Technacy AI, I want to try the AI Receptionist',
    messages: {
      EN: [
        { from: 'user', text: 'Good evening, do you have a dental slot open for Friday at 2 PM?', time: '18:20' },
        { from: 'ai', text: 'Good evening! Yes, Friday at 2:00 PM is available. May I have your full name and phone number to reserve it?', time: '18:20' },
        { from: 'user', text: 'Yes, please reserve it for 2 PM.', time: '18:21' },
        { from: 'ai', text: 'Booked! We will send a reminder before your appointment. Reply here on WhatsApp if you need directions or to reschedule.', time: '18:21' },
      ],
      PID: [
        { from: 'user', text: 'Good evening, space dey for Friday 2 PM?', time: '18:20' },
        { from: 'ai', text: 'Good evening! Yes, Friday 2:00 PM dey free. Send your name and phone number make I keep am for you.', time: '18:20' },
        { from: 'user', text: 'Okay abeg reserve am for 2 PM.', time: '18:21' },
        { from: 'ai', text: 'E don lock! We go remind you before your time. Message us on WhatsApp anytime if you wan change time.', time: '18:21' },
      ],
      FR: [
        { from: 'user', text: 'Bonsoir, avez-vous un créneau disponible vendredi à 14h ?', time: '18:20' },
        { from: 'ai', text: 'Bonsoir ! Oui, vendredi à 14h00 est libre. Puis-je avoir votre nom et numéro pour réserver ?', time: '18:20' },
        { from: 'user', text: 'Oui, réservez 14h s’il vous plaît.', time: '18:21' },
        { from: 'ai', text: 'C’est confirmé ! Un rappel vous sera envoyé avant le rendez-vous. Écrivez-nous sur WhatsApp pour toute modification.', time: '18:21' },
      ],
    },
    quickReplies: {
      EN: ['Check Another Time', 'Continue on WhatsApp'],
      PID: ['Check Another Time', 'Chat on WhatsApp'],
      FR: ['Autre créneau', 'Continuer sur WhatsApp'],
    },
  },
  {
    id: 'sales',
    label: 'AI Sales Agent',
    agent: 'AI Sales Agent',
    role: 'Pricing & Closing',
    whatsappText: 'Hi Technacy AI, I want to try the AI Sales Agent',
    messages: {
      EN: [
        { from: 'user', text: 'Hi, how much is delivery within Abuja for 2 pairs of shoes?', time: '11:02' },
        { from: 'ai', text: 'Hello! Delivery within Abuja is ₦3,500. Both pairs are in stock and we offer a 5% bundle discount today. Would you like the payment link?', time: '11:02' },
        { from: 'user', text: 'Yes, send the link please.', time: '11:03' },
        { from: 'ai', text: 'Order summary ready! I have shared the payment details on WhatsApp so we can dispatch once confirmed.', time: '11:03' },
      ],
      PID: [
        { from: 'user', text: 'How much be delivery inside Abuja for 2 pairs of shoe?', time: '11:02' },
        { from: 'ai', text: 'Hello! Delivery inside Abuja na ₦3,500. Both pairs dey available and 5% discount dey if you buy two today. Make I send account details?', time: '11:02' },
        { from: 'user', text: 'Yes, send am.', time: '11:03' },
        { from: 'ai', text: 'Sharp! I don send order details for WhatsApp. Once you pay, we go dispatch immediately.', time: '11:03' },
      ],
      FR: [
        { from: 'user', text: 'Bonjour, combien coûte la livraison à Abuja pour 2 paires ?', time: '11:02' },
        { from: 'ai', text: 'Bonjour ! La livraison à Abuja est à 3 500 ₦. Les 2 paires sont en stock avec -5 % aujourd’hui. Souhaitez-vous le lien de paiement ?', time: '11:02' },
        { from: 'user', text: 'Oui, envoyez le lien.', time: '11:03' },
        { from: 'ai', text: 'Parfait ! Le récapitulatif est prêt sur WhatsApp pour lancer l’expédition dès confirmation.', time: '11:03' },
      ],
    },
    quickReplies: {
      EN: ['Ask About Bundle', 'Order on WhatsApp'],
      PID: ['Ask For Discount', 'Order on WhatsApp'],
      FR: ['Demander remise', 'Commander sur WhatsApp'],
    },
  },
  {
    id: 'support',
    label: 'Website Support',
    agent: 'AI Website Support Agent',
    role: 'Lead Capture & Handoff',
    whatsappText: 'Hi Technacy AI, I want to try the AI Website Support Agent',
    messages: {
      EN: [
        { from: 'user', text: 'Do you build custom portals for schools?', time: '14:40' },
        { from: 'ai', text: 'Yes! Custom websites and web apps start from ₦500,000–₦1,000,000. May I take your WhatsApp number so our team can schedule a free discovery call?', time: '14:40' },
        { from: 'user', text: 'Sure, let us continue on WhatsApp.', time: '14:41' },
        { from: 'ai', text: 'Great! Tap below to continue directly on WhatsApp with your inquiry pre-filled.', time: '14:41' },
      ],
      PID: [
        { from: 'user', text: 'Una dey build school portal?', time: '14:40' },
        { from: 'ai', text: 'Yes! Custom website and web app start from ₦500,000–₦1,000,000. Drop your WhatsApp number make we set free discovery call.', time: '14:40' },
        { from: 'user', text: 'Okay make we yarn on WhatsApp.', time: '14:41' },
        { from: 'ai', text: 'No wahala! Tap the button below to continue on WhatsApp straight.', time: '14:41' },
      ],
      FR: [
        { from: 'user', text: 'Développez-vous des portails sur mesure pour écoles ?', time: '14:40' },
        { from: 'ai', text: 'Oui ! Les sites et applications web commencent entre 500 000 et 1 000 000 ₦. Souhaitez-vous continuer sur WhatsApp pour un appel découverte gratuit ?', time: '14:40' },
        { from: 'user', text: 'Oui, passons sur WhatsApp.', time: '14:41' },
        { from: 'ai', text: 'Parfait ! Cliquez ci-dessous pour ouvrir WhatsApp avec votre demande pré-remplie.', time: '14:41' },
      ],
    },
    quickReplies: {
      EN: ['Get Custom Quote', 'Open WhatsApp'],
      PID: ['Get Quote', 'Open WhatsApp'],
      FR: ['Demander un devis', 'Ouvrir WhatsApp'],
    },
  },
  {
    id: 'tutor',
    label: 'Technacy Tutor',
    agent: 'Technacy Tutor',
    role: 'AI Education on WhatsApp',
    whatsappText: 'Hi Technacy AI, I want to start using Technacy Tutor',
    messages: {
      EN: [
        { from: 'user', text: 'Explain photosynthesis simply for Secondary school revision.', time: '16:05' },
        { from: 'ai', text: 'Photosynthesis is how green plants make their own food using sunlight, water, and carbon dioxide—releasing oxygen as a byproduct.', time: '16:05' },
        { from: 'user', text: 'Give me one quick practice question.', time: '16:06' },
        { from: 'ai', text: 'Which green pigment traps sunlight in leaves? Reply A) Hemoglobin or B) Chlorophyll. Tap below to start Technacy Tutor on WhatsApp.', time: '16:06' },
      ],
      PID: [
        { from: 'user', text: 'Explain photosynthesis simple way for Secondary exam.', time: '16:05' },
        { from: 'ai', text: 'Photosynthesis na how green plant dey cook im own food with sunlight, water, and carbon dioxide. E go come release oxygen.', time: '16:05' },
        { from: 'user', text: 'Give me one quick question.', time: '16:06' },
        { from: 'ai', text: 'Wetin be the green thing inside leaf wey catch sunlight? A) Hemoglobin or B) Chlorophyll. Tap below to start Technacy Tutor on WhatsApp.', time: '16:06' },
      ],
      FR: [
        { from: 'user', text: 'Explique la photosynthèse simplement pour le secondaire.', time: '16:05' },
        { from: 'ai', text: 'La photosynthèse permet aux plantes vertes de fabriquer leur nourriture avec la lumière, l’eau et le CO₂, tout en libérant de l’oxygène.', time: '16:05' },
        { from: 'user', text: 'Donne-moi une question rapide.', time: '16:06' },
        { from: 'ai', text: 'Quel pigment vert capte la lumière dans les feuilles ? A) Hémoglobine ou B) Chlorophylle. Cliquez ci-dessous pour Technacy Tutor sur WhatsApp.', time: '16:06' },
      ],
    },
    quickReplies: {
      EN: ['Answer: B) Chlorophyll', 'Start Technacy Tutor'],
      PID: ['Answer: B) Chlorophyll', 'Start Technacy Tutor'],
      FR: ['Réponse : B) Chlorophylle', 'Démarrer Technacy Tutor'],
    },
  },
];

const FAQS = [
  {
    question: 'Who is Austin?',
    answer:
      'Austin is our Front Desk & Client Onboarding AI agent. Austin greets visitors, explains Technacy AI services, and helps new clients get started smoothly—free for Technacy AI clients.',
  },
  {
    question: 'How does billing work for the 10 AI Workers?',
    answer:
      'Each AI worker has its own separate pricing. You can choose Monthly billing, Quarterly billing (10% off), or Annual billing (2 months free).',
  },
  {
    question: 'Is Technacy Tutor separate from the business AI workers?',
    answer:
      'Yes. Technacy Tutor is a separate monthly AI tutoring product on WhatsApp with plans for Primary (₦2,000), Secondary (₦3,500), University (₦5,500), and Educator (₦7,500).',
  },
  {
    question: 'How much does custom development cost?',
    answer:
      'Simple automation or AI agents range from ₦200,000–₦500,000, websites/web apps/business systems from ₦500,000–₦1,000,000, and full SaaS/custom platforms from ₦1,000,000–₦2,000,000+. Final quote follows a free discovery call, with 50% deposit to start and 50% on delivery.',
  },
  {
    question: 'Which languages are supported?',
    answer:
      'Technacy AI supports English, Pidgin, and French across WhatsApp conversations and demonstrations.',
  },
  {
    question: 'How do I request data deletion?',
    answer:
      'Email Support@gmail.com with the subject "Data Deletion Request" and include your phone number. Data is deleted within 30 days except legally required records, with confirmation by reply.',
  },
];

const TESTIMONIALS = [
  {
    id: 'hotel',
    rating: 5,
    badge: '+42% Weekend Bookings',
    quote:
      '"Technacy AI replies faster than my front-desk staff. Since deploying our AI Receptionist on WhatsApp, our weekend room bookings jumped by 42% without hiring extra night-shift workers."',
    name: 'Babatunde Adeyemi',
    role: 'General Manager, Hotel • Port Harcourt',
    status: 'Verified Client',
  },
  {
    id: 'clinic',
    rating: 5,
    badge: '70% Fewer Missed Calls',
    quote:
      '"Our reception phone used to ring non-stop. Now our AI Receptionist handles patient appointment bookings and lab inquiries smoothly in both English and Pidgin while my nurses focus on care."',
    name: 'Dr. Ngozi Okafor',
    role: 'Medical Director, Specialist Clinic • Lagos',
    status: 'Verified Client',
  },
  {
    id: 'solar',
    rating: 5,
    badge: '3.2x Faster Lead Response',
    quote:
      '"Our AI Sales Agent qualifies every solar lead that messages us from Instagram and WhatsApp, shares our pricing breakdown, and follows up automatically until they book a site inspection."',
    name: 'Chukwudi Eze',
    role: 'Founder, Solar Energy Business • Abuja',
    status: 'Verified Client',
  },
  {
    id: 'onboarding',
    rating: 5,
    badge: '5-Day Full Deployment',
    quote:
      '"We needed an AI team that understands West African buyers. Austin onboarded our staff smoothly and our AI Support Agent now handles order tracking and FAQs around the clock."',
    name: 'Amina Yusuf',
    role: 'Operations Lead, Home Essentials Store • Lagos',
    status: 'Verified Client',
  },
];

const CORE_VALUES = [
  {
    title: 'Bold',
    icon: Sparkles,
    description: 'We build practical AI solutions that tackle real operational bottlenecks head-on.',
  },
  {
    title: 'Fast',
    icon: Zap,
    description: 'Streamlined onboarding and clear workflows designed to get your business running without unnecessary friction.',
  },
  {
    title: 'Human-First AI',
    icon: HeartHandshake,
    description: 'AI handles repetitive tasks and first responses while keeping human teams in control of critical decisions.',
  },
  {
    title: 'Excellence',
    icon: Award,
    description: 'Clear pricing, reliable support, and quality engineering built for long-term business growth.',
  },
];

const INDUSTRY_SOLUTIONS = [
  {
    id: 'hotels',
    name: 'Hotels & Shortlets',
    icon: Building2,
    recommendedWorker: 'AI Receptionist',
    pain: 'Guests message late at night asking for room rates and availability, and book elsewhere when replies are delayed.',
    fix: 'Your AI Receptionist replies on WhatsApp 24/7, shares rates and photos, and captures booking details instantly.',
    flow: ['Guest', 'WhatsApp', 'AI Receptionist', 'Booking Team', 'Confirmed Stay'],
  },
  {
    id: 'schools',
    name: 'Schools & Institutes',
    icon: School,
    recommendedWorker: 'Technacy Tutor & Austin',
    pain: 'Parents ask repetitive admission and fee questions while students need extra revision support outside class.',
    fix: 'Austin and Website Support handle admission inquiries, while Technacy Tutor supports learners on WhatsApp.',
    flow: ['Parent / Student', 'WhatsApp', 'AI Agent / Tutor', 'Admin / Teacher', 'Enrollment / Mastery'],
  },
  {
    id: 'ecommerce',
    name: 'Shops & E-commerce',
    icon: ShoppingBag,
    recommendedWorker: 'AI Sales Agent',
    pain: 'Customers drop off in DMs after asking for prices, sizes, or delivery fees.',
    fix: 'Your AI Sales Agent answers product questions, shares pricing, follows up warm leads, and helps close orders.',
    flow: ['Shopper', 'WhatsApp / Web', 'AI Sales Agent', 'Order Desk', 'Paid Order'],
  },
  {
    id: 'clinics',
    name: 'Clinics & Hospitals',
    icon: Stethoscope,
    recommendedWorker: 'AI Receptionist',
    pain: 'Front desks get overwhelmed handling appointment scheduling, clinic hours, and routine inquiries.',
    fix: 'Your AI Receptionist manages appointment requests, answers FAQs, and routes urgent cases to staff.',
    flow: ['Patient', 'WhatsApp', 'AI Receptionist', 'Nurse / Front Desk', 'Booked Visit'],
  },
  {
    id: 'churches',
    name: 'Churches & NGOs',
    icon: Landmark,
    recommendedWorker: 'AI Business Assistant',
    pain: 'First-time visitors, event registrants, and volunteers need timely updates and structured follow-up.',
    fix: 'AI workers welcome newcomers, share service times and event details, and coordinate reminders.',
    flow: ['Visitor / Member', 'WhatsApp', 'AI Assistant', 'Follow-up Team', 'Engaged Member'],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    icon: HomeIcon,
    recommendedWorker: 'AI Lead Generator',
    pain: 'Property inquiries come in from ads, but agents spend too much time qualifying unqualified leads.',
    fix: 'Your AI Lead Generator asks budget and location questions, qualifies prospects, and books inspections.',
    flow: ['Prospect', 'WhatsApp / Web', 'AI Lead Generator', 'Agent', 'Site Inspection'],
  },
  {
    id: 'restaurants',
    name: 'Restaurants & Lounges',
    icon: Utensils,
    recommendedWorker: 'AI Receptionist',
    pain: 'Busy peak hours lead to missed table reservation requests and delayed menu responses.',
    fix: 'Customers receive menus, hours, and table booking confirmations directly on WhatsApp anytime.',
    flow: ['Diner', 'WhatsApp', 'AI Receptionist', 'Host Desk', 'Table Reserved'],
  },
  {
    id: 'logistics',
    name: 'Logistics & Dispatch',
    icon: Truck,
    recommendedWorker: 'AI Website Support Agent',
    pain: 'Clients repeatedly ask for delivery quotes, pickup scheduling, and dispatch status.',
    fix: 'AI captures pickup/drop-off details, answers rate questions, and hands off confirmed jobs to dispatch.',
    flow: ['Sender', 'WhatsApp / Web', 'AI Support Agent', 'Dispatch Rider', 'Delivered Package'],
  },
];

// ============================================================================
// MOTION PRIMITIVES (GPU-ACCELERATED, FAIL-SAFE SCROLL)
// ============================================================================
function ScrollProgressBar() {
  const barRef = useRef(null);

  useEffect(() => {
    let rafId = null;
    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
      rafId = null;
    };
    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={barRef}
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-[#E8C766] via-[#D4AF37] to-[#C9A227] pointer-events-none"
      style={{ transform: 'scaleX(0)' }}
    />
  );
}

function Reveal({ children, delay = 0, className = '' }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);

    const fallback = setTimeout(() => setVisible(true), 900);
    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function SpotlightCard({ children, highlight = false, className = '' }) {
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current || !glowRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.background = `radial-gradient(280px circle at ${x}px ${y}px, rgba(212,175,55,0.12), transparent 65%)`;
  };

  const handleMouseLeave = () => {
    if (glowRef.current) {
      glowRef.current.style.background = 'transparent';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-2xl bg-[#111111] border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
        highlight
          ? 'border-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.12)]'
          : 'border-[#1A1A1A] hover:border-[#D4AF37]/60'
      } ${className}`}
    >
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />
      <div className="relative z-10 flex flex-col justify-between h-full">{children}</div>
    </div>
  );
}

function AnimatedStatValue({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const animate = () => {
      const duration = 1200;
      const startTime = performance.now();
      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        setCount(Math.floor(progress * target));
        if (progress < 1) requestAnimationFrame(step);
        else setCount(target);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
      {eyebrow && (
        <span className="inline-block text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-[#D4AF37]">
          {eyebrow}
        </span>
      )}
      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.12]"
        style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base text-[#8A8A8A] leading-[1.7]">{subtitle}</p>
      )}
    </div>
  );
}

function TechnacyRobotIcon({ className = 'w-10 h-10', animate = true }) {
  const uid = useId().replace(/:/g, '');
  const goldMain = `tgMain-${uid}`;
  const goldDark = `tgDark-${uid}`;
  const goldLight = `tgLight-${uid}`;
  const whiteGlow = `twGlow-${uid}`;
  const goldGlow = `tgGlow-${uid}`;
  const orbitId = `tOrbit-${uid}`;

  return (
    <svg
      viewBox="0 0 240 240"
      className={`${className} overflow-visible flex-shrink-0`}
      role="img"
      aria-label="Technacy AI Sculpted Gold Robotic Icon"
    >
      <defs>
        <linearGradient id={goldMain} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#F5DC8B" />
          <stop offset="35%" stopColor="#E0BC54" />
          <stop offset="70%" stopColor="#C9A227" />
          <stop offset="100%" stopColor="#9A7516" />
        </linearGradient>
        <linearGradient id={goldDark} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B88E1F" />
          <stop offset="100%" stopColor="#6E520A" />
        </linearGradient>
        <linearGradient id={goldLight} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="50%" stopColor="#E8C766" />
          <stop offset="100%" stopColor="#B88E1F" />
        </linearGradient>
        <filter id={whiteGlow} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={goldGlow} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <path
          id={orbitId}
          d="M 32 146 C 18 100, 198 54, 212 100 C 226 146, 46 192, 32 146 Z"
        />
      </defs>

      {/* Back half of tilted gold orbit ring */}
      <path
        d="M 32 146 C 18 100, 198 54, 212 100"
        fill="none"
        stroke={`url(#${goldLight})`}
        strokeWidth="2.4"
        opacity="0.7"
        filter={`url(#${goldGlow})`}
      />

      {/* Sculpted gold robotic head bust */}
      <g>
        {/* Neck / sharp V-collar */}
        <path
          d="M 92 156 L 148 156 L 144 176 L 120 208 L 96 176 Z"
          fill={`url(#${goldDark})`}
          stroke="#4A3506"
          strokeWidth="1"
        />
        <path
          d="M 96 172 L 120 198 L 144 172 L 146 158 L 120 176 L 94 158 Z"
          fill={`url(#${goldMain})`}
        />
        <line x1="120" y1="176" x2="120" y2="206" stroke="#F5DC8B" strokeWidth="1" opacity="0.8" />

        {/* Ear pods */}
        <path
          d="M 74 98 C 66 102, 66 126, 76 134 L 84 128 L 82 100 Z"
          fill={`url(#${goldDark})`}
          stroke="#F5DC8B"
          strokeWidth="0.9"
        />
        <path
          d="M 166 98 C 174 102, 174 126, 164 134 L 156 128 L 158 100 Z"
          fill={`url(#${goldDark})`}
          stroke="#F5DC8B"
          strokeWidth="0.9"
        />

        {/* Outer head silhouette */}
        <path
          d="M 120 30
             C 129 30, 134 38, 139 42
             C 158 52, 166 74, 164 100
             C 162 124, 152 146, 138 158
             C 131 164, 125 166, 120 166
             C 115 166, 109 164, 102 158
             C 88 146, 78 124, 76 100
             C 74 74, 82 52, 101 42
             C 106 38, 111 30, 120 30 Z"
          fill={`url(#${goldMain})`}
          stroke="#FFF0B8"
          strokeWidth="0.8"
        />

        {/* Center forehead crest */}
        <path
          d="M 120 31
             C 127 31, 132 42, 132 62
             L 124 98
             L 120 104
             L 116 98
             L 108 62
             C 108 42, 113 31, 120 31 Z"
          fill={`url(#${goldLight})`}
          opacity="0.92"
        />

        {/* Brow & cheek panel lines */}
        <path
          d="M 101 42 C 102 68, 106 86, 114 98"
          fill="none"
          stroke="#7A5A0C"
          strokeWidth="1.2"
          opacity="0.7"
        />
        <path
          d="M 139 42 C 138 68, 134 86, 126 98"
          fill="none"
          stroke="#7A5A0C"
          strokeWidth="1.2"
          opacity="0.7"
        />
        <path
          d="M 80 112 L 106 130 L 114 146 L 126 146 L 134 130 L 160 112"
          fill="none"
          stroke="#7A5A0C"
          strokeWidth="1.1"
          opacity="0.65"
        />

        {/* Chin / mouth grille */}
        <path
          d="M 108 144 C 115 147, 125 147, 132 144"
          fill="none"
          stroke="#FFF0B8"
          strokeWidth="1.1"
          opacity="0.8"
        />
        <path
          d="M 111 149 C 116 151, 124 151, 129 149"
          fill="none"
          stroke="#7A5A0C"
          strokeWidth="1"
          opacity="0.75"
        />

        {/* Glowing white angled eyes */}
        <g className={animate ? 'animate-eye-pulse' : ''}>
          <path
            d="M 88 102 C 98 102, 108 108, 112 116 C 104 117, 94 113, 88 102 Z"
            fill="#FFFFFF"
            filter={`url(#${whiteGlow})`}
          />
          <path
            d="M 152 102 C 142 102, 132 108, 128 116 C 136 117, 146 113, 152 102 Z"
            fill="#FFFFFF"
            filter={`url(#${whiteGlow})`}
          />
        </g>
      </g>

      {/* Front half of tilted gold orbit ring */}
      <path
        d="M 212 100 C 226 146, 46 192, 32 146"
        fill="none"
        stroke={`url(#${goldLight})`}
        strokeWidth="2.8"
        strokeLinecap="round"
        filter={`url(#${goldGlow})`}
      />

      {/* Animated glowing white orbital sphere */}
      {animate ? (
        <circle r="7.5" fill="#FFFFFF" filter={`url(#${whiteGlow})`}>
          <animateMotion dur="5s" repeatCount="indefinite" rotate="auto">
            <mpath href={`#${orbitId}`} />
          </animateMotion>
        </circle>
      ) : (
        <circle cx="206" cy="92" r="7.5" fill="#FFFFFF" filter={`url(#${whiteGlow})`} />
      )}
    </svg>
  );
}

function HeroRobotIcon() {
  const uid = useId().replace(/:/g, '');
  const eyeGlow = `austinEyeGlow-${uid}`;
  const orbGlow = `austinOrbGlow-${uid}`;

  return (
    <div className="relative flex items-center justify-center w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] select-none">
      {/* Subtle outer concentric rings */}
      <div className="absolute inset-0 rounded-full border border-[#D4AF37]/15 pointer-events-none" />
      <div className="absolute inset-6 sm:inset-8 rounded-full border border-[#D4AF37]/20 pointer-events-none" />

      <svg
        viewBox="0 0 320 320"
        className="w-[260px] h-[260px] sm:w-[310px] sm:h-[310px] overflow-visible"
        role="img"
        aria-label="Austin — Technacy AI Gold Robot Mascot"
      >
        <defs>
          <filter id={eyeGlow} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id={orbGlow} x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Slowly rotating tilted orbit ring + glowing white orb */}
        <g className="animate-orbit-slow" style={{ transformOrigin: '160px 168px' }}>
          <ellipse
            cx="160"
            cy="168"
            rx="124"
            ry="44"
            transform="rotate(-14 160 168)"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="3"
            strokeDasharray="10 8"
            opacity="0.55"
          />
          <ellipse
            cx="160"
            cy="168"
            rx="124"
            ry="44"
            transform="rotate(-14 160 168)"
            fill="none"
            stroke="#E8C766"
            strokeWidth="3.5"
            strokeDasharray="210 340"
            strokeLinecap="round"
          />
          <circle cx="272" cy="182" r="10" fill="#FFFFFF" filter={`url(#${orbGlow})`} />
        </g>

        {/* Antenna */}
        <line x1="160" y1="62" x2="160" y2="92" stroke="#D4AF37" strokeWidth="6" strokeLinecap="round" />
        <circle cx="160" cy="52" r="18" fill="none" stroke="#D4AF37" strokeWidth="2" className="animate-antenna-ring" />
        <circle cx="160" cy="52" r="10" fill="#E8C766" />

        {/* Ear pods */}
        <rect x="66" y="128" width="22" height="58" rx="11" fill="#D4AF37" />
        <rect x="232" y="128" width="22" height="58" rx="11" fill="#D4AF37" />

        {/* Robot head */}
        <rect x="92" y="92" width="136" height="128" rx="34" fill="#111111" stroke="#E8C766" strokeWidth="9" />
        <path d="M 134 92 L 186 92 L 178 104 L 142 104 Z" fill="#D4AF37" />

        {/* Visor */}
        <rect x="114" y="122" width="92" height="50" rx="18" fill="#0B0B0B" stroke="#D4AF37" strokeWidth="2.5" opacity="0.9" />

        {/* Blinking glowing white eyes */}
        <g className="animate-eye-blink" style={{ transformOrigin: '160px 147px' }}>
          <circle cx="141" cy="147" r="16" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2.5" />
          <circle cx="179" cy="147" r="16" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2.5" />
          <circle cx="141" cy="147" r="10.5" fill="#FFFFFF" filter={`url(#${eyeGlow})`} />
          <circle cx="179" cy="147" r="10.5" fill="#FFFFFF" filter={`url(#${eyeGlow})`} />
        </g>

        {/* Mouth pills */}
        <rect x="131" y="191" width="12" height="7" rx="3.5" fill="#D4AF37" />
        <rect x="149" y="189" width="22" height="11" rx="5.5" fill="#E8C766" />
        <rect x="177" y="191" width="12" height="7" rx="3.5" fill="#D4AF37" />

        {/* Neck & base */}
        <path d="M 132 220 L 188 220 L 178 244 L 142 244 Z" fill="#D4AF37" />
        <rect x="116" y="250" width="88" height="16" rx="8" fill="#111111" stroke="#E8C766" strokeWidth="4.5" />
      </svg>
    </div>
  );
}

function HeroRobotVisual() {
  return (
    <div className="relative flex flex-col items-center justify-center py-10 sm:py-16 min-h-[340px] sm:min-h-[420px]">
      {/* Subtle circular gold radial aura behind robot icon */}
      <div
        className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-[#D4AF37]/15 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(212,175,55,0.18) 0%, rgba(212,175,55,0.04) 45%, rgba(0,0,0,0) 72%)',
        }}
      />
      <div
        className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full blur-3xl pointer-events-none animate-pulse-glow"
        style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.22) 0%, rgba(0,0,0,0) 70%)' }}
      />

      {/* Top-Left Floating Pill: 24/7 Available */}
      <div className="hidden sm:flex absolute top-2 left-0 lg:-left-6 z-20 animate-float-card-1 items-center gap-3 rounded-2xl bg-[#111111]/95 border border-[#1A1A1A] px-4 py-3 shadow-2xl backdrop-blur">
        <div className="w-9 h-9 rounded-xl bg-black border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
          <Clock className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs font-extrabold text-white leading-tight">24/7 Available</p>
          <p className="text-[11px] text-[#8A8A8A] mt-0.5">Replies while you sleep</p>
        </div>
      </div>

      {/* Top-Right Floating Pill: 3 Languages */}
      <div className="hidden sm:flex absolute top-14 right-0 lg:-right-6 z-20 animate-float-card-2 items-center gap-3 rounded-2xl bg-[#111111]/95 border border-[#1A1A1A] px-4 py-3 shadow-2xl backdrop-blur">
        <div className="w-9 h-9 rounded-xl bg-black border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
          <Globe className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs font-extrabold text-white leading-tight">3 Languages</p>
          <p className="text-[11px] text-[#8A8A8A] mt-0.5">English • Pidgin • French</p>
        </div>
      </div>

      {/* Exact Animated Austin Mascot Robot Icon */}
      <div className="relative z-10 animate-float-slow px-4">
        <HeroRobotIcon />
      </div>

      {/* Bottom Floating Pill: 10 AI Workers */}
      <div className="hidden sm:flex absolute bottom-2 left-6 lg:left-2 z-20 animate-float-card-3 items-center gap-3 rounded-2xl bg-[#111111]/95 border border-[#D4AF37]/45 px-4 py-3 shadow-2xl backdrop-blur">
        <div className="w-9 h-9 rounded-xl bg-[#D4AF37] text-black flex items-center justify-center">
          <Users className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs font-extrabold text-white leading-tight">10 AI Workers</p>
          <p className="text-[11px] text-[#D4AF37] font-semibold mt-0.5">One team for your business</p>
        </div>
      </div>

      {/* Mobile Compact Pills Row */}
      <div className="relative z-20 mt-8 grid grid-cols-3 gap-2.5 w-full max-w-md sm:hidden">
        <div className="rounded-xl bg-[#111111]/95 border border-[#D4AF37]/35 px-2.5 py-2.5 text-center backdrop-blur">
          <Clock className="w-4 h-4 text-[#D4AF37] mx-auto mb-1" />
          <p className="text-[11px] font-bold text-white">24/7 Available</p>
          <p className="text-[9px] text-[#8A8A8A] mt-0.5 leading-tight">Replies while you sleep</p>
        </div>
        <div className="rounded-xl bg-[#111111]/95 border border-[#D4AF37]/35 px-2.5 py-2.5 text-center backdrop-blur">
          <Globe className="w-4 h-4 text-[#D4AF37] mx-auto mb-1" />
          <p className="text-[11px] font-bold text-white">3 Languages</p>
          <p className="text-[9px] text-[#8A8A8A] mt-0.5 leading-tight">English • Pidgin • French</p>
        </div>
        <div className="rounded-xl bg-[#111111]/95 border border-[#D4AF37]/35 px-2.5 py-2.5 text-center backdrop-blur">
          <Users className="w-4 h-4 text-[#D4AF37] mx-auto mb-1" />
          <p className="text-[11px] font-bold text-white">10 AI Workers</p>
          <p className="text-[9px] text-[#D4AF37] mt-0.5 leading-tight">One team for your business</p>
        </div>
      </div>
    </div>
  );
}

function WorkerCard({ worker, billingCycle }) {
  const Icon = worker.icon;
  const priceLabel = worker.isFreeForClients
    ? 'Free for Technacy AI clients'
    : billingCycle === 'monthly'
    ? `${formatNaira(worker.monthly)} / month`
    : billingCycle === 'quarterly'
    ? `${formatNaira(worker.quarterly)} / quarter`
    : `${formatNaira(worker.annual)} / year`;

  return (
    <SpotlightCard highlight={worker.isFreeForClients} className="p-6">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-black border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
            <Icon className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black border border-[#1A1A1A] text-[#D4AF37]">
            {worker.filterGroup}
          </span>
        </div>

        <h3
          className="text-xl font-extrabold text-white"
          style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
        >
          {worker.name}
        </h3>
        <p className="text-xs font-semibold text-[#D4AF37] mt-0.5">{worker.role}</p>

        <div className="my-4 py-3 border-y border-[#1A1A1A]">
          <p
            className={`font-extrabold ${worker.isFreeForClients ? 'text-base text-[#D4AF37]' : 'text-2xl text-white'}`}
            style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
          >
            {priceLabel}
          </p>
        </div>

        <p className="text-sm text-[#8A8A8A] leading-[1.7] mb-4">{worker.summary}</p>
        <ul className="space-y-2 mb-6">
          {worker.features.map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-white/90">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href={getWhatsAppUrl(`Hi Technacy AI, I want to learn more about ${worker.name} (${worker.role})`)}
        target="_blank"
        rel="noopener noreferrer"
        className={`w-full min-h-[44px] py-3 rounded-full font-bold text-xs flex items-center justify-center gap-2 transition-colors ${
          worker.isFreeForClients
            ? 'bg-[#D4AF37] text-black hover:bg-[#C9A227]'
            : 'bg-[#1A1A1A] text-white hover:bg-[#D4AF37] hover:text-black'
        }`}
      >
        <span>Chat on WhatsApp</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </a>
    </SpotlightCard>
  );
}

function AnimatedConversationDemo({ onBookDemo }) {
  const [scenarioId, setScenarioId] = useState(CONVERSATION_SCENARIOS[0].id);
  const [lang, setLang] = useState('EN');
  const [visibleCount, setVisibleCount] = useState(1);
  const [isTyping, setIsTyping] = useState(false);
  const [paused, setPaused] = useState(false);
  const chatContainerRef = useRef(null);

  const scenario = CONVERSATION_SCENARIOS.find((s) => s.id === scenarioId) || CONVERSATION_SCENARIOS[0];
  const messages = scenario.messages[lang] || scenario.messages.EN;
  const quickReplies = scenario.quickReplies[lang] || scenario.quickReplies.EN;

  useEffect(() => {
    setVisibleCount(1);
    setIsTyping(false);
  }, [scenarioId, lang]);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleCount(messages.length);
      setIsTyping(false);
      return;
    }

    if (visibleCount < messages.length) {
      const nextMsg = messages[visibleCount];
      if (nextMsg.from === 'ai') {
        setIsTyping(true);
        const timer = setTimeout(() => {
          setIsTyping(false);
          setVisibleCount((c) => c + 1);
        }, 1200);
        return () => clearTimeout(timer);
      }
      const timer = setTimeout(() => setVisibleCount((c) => c + 1), 1300);
      return () => clearTimeout(timer);
    }

    const loopTimer = setTimeout(() => {
      setVisibleCount(1);
    }, 3800);
    return () => clearTimeout(loopTimer);
  }, [visibleCount, paused, messages]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [visibleCount, isTyping]);

  const handleReplay = () => {
    setVisibleCount(1);
    setIsTyping(false);
    setPaused(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-5 space-y-6">
        <span className="inline-block text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-[#D4AF37]">
          ANIMATED CONVERSATIONS
        </span>
        <h2
          className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
        >
          See How Your AI Team Talks to Customers
        </h2>
        <p className="text-sm sm:text-base text-[#8A8A8A] leading-[1.7]">
          Switch between realistic Nigerian business scenarios and languages (English, Pidgin, French). Hover or tap the chat window to pause anytime.
        </p>

        <div className="space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-white">Choose Scenario</p>
          <div className="flex flex-wrap gap-2">
            {CONVERSATION_SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setScenarioId(s.id)}
                className={`min-h-[40px] px-4 rounded-full text-xs font-bold transition-colors ${
                  scenarioId === s.id
                    ? 'bg-[#D4AF37] text-black'
                    : 'bg-[#111111] border border-[#1A1A1A] text-[#8A8A8A] hover:text-white'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-white">Language</p>
          <div className="inline-flex p-1 rounded-full bg-[#111111] border border-[#1A1A1A] gap-1">
            {[
              { code: 'EN', label: 'English' },
              { code: 'PID', label: 'Pidgin' },
              { code: 'FR', label: 'French' },
            ].map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                className={`min-h-[38px] px-4 rounded-full text-xs font-bold transition-colors ${
                  lang === l.code ? 'bg-white text-black' : 'text-[#8A8A8A] hover:text-white'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="min-h-[42px] px-4 rounded-full bg-[#111111] border border-[#1A1A1A] text-white text-xs font-bold inline-flex items-center gap-2 hover:border-[#D4AF37]"
          >
            {paused ? <Play className="w-3.5 h-3.5 text-[#D4AF37]" /> : <Pause className="w-3.5 h-3.5 text-[#D4AF37]" />}
            <span>{paused ? 'Resume' : 'Pause'}</span>
          </button>
          <button
            type="button"
            onClick={handleReplay}
            className="min-h-[42px] px-4 rounded-full bg-[#111111] border border-[#1A1A1A] text-white text-xs font-bold inline-flex items-center gap-2 hover:border-[#D4AF37]"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Replay</span>
          </button>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="max-w-md mx-auto rounded-[28px] bg-[#111111] border-2 border-[#D4AF37]/40 shadow-[0_20px_60px_rgba(0,0,0,0.65)] overflow-hidden"
        >
          <div className="bg-black px-5 py-4 border-b border-[#1A1A1A] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#D4AF37] text-black flex items-center justify-center font-extrabold text-sm">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-white">{scenario.agent}</p>
                <p className="text-[11px] font-semibold text-[#D4AF37]">{scenario.role}</p>
              </div>
            </div>
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#111111] border border-[#1A1A1A] text-[#25D366]">
              Online
            </span>
          </div>

          <div ref={chatContainerRef} className="p-4 h-80 overflow-y-auto space-y-3 bg-black">
            {messages.slice(0, visibleCount).map((m, idx) => (
              <div
                key={`${scenarioId}-${lang}-${idx}`}
                className={`animate-msg-in flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    m.from === 'user'
                      ? 'bg-[#D4AF37] text-black font-medium rounded-br-sm'
                      : 'bg-[#111111] text-white border border-[#1A1A1A] rounded-bl-sm'
                  }`}
                >
                  <p>{m.text}</p>
                  <div
                    className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
                      m.from === 'user' ? 'text-black/70' : 'text-[#8A8A8A]'
                    }`}
                  >
                    <span>{m.time}</span>
                    {m.from === 'user' && <CheckCheck className="w-3.5 h-3.5" />}
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-[#111111] border border-[#1A1A1A] rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-bounce [animation-delay:150ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-[#111111] border-t border-[#1A1A1A] space-y-3">
            <div className="flex flex-wrap gap-2">
              {quickReplies.map((qr, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onBookDemo(scenario.agent)}
                  className="text-[11px] font-semibold px-3 py-1.5 rounded-full bg-black border border-[#1A1A1A] text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                >
                  {qr}
                </button>
              ))}
            </div>
            <a
              href={getWhatsAppUrl(scenario.whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] py-2.5 rounded-full bg-[#25D366] text-black text-xs font-extrabold flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function TechnacyLogo({ variant = 'horizontal', size = 'md', showMotto = false, onClick }) {
  const wordSize =
    size === 'hero'
      ? 'text-2xl sm:text-3xl'
      : size === 'footer'
      ? 'text-[27px] sm:text-[34px]'
      : 'text-2xl sm:text-[27px]';

  const RobotHead = (
    <TechnacyRobotIcon
      className={size === 'footer' ? 'w-[64px] h-[64px]' : 'w-[54px] h-[54px]'}
      animate={true}
    />
  );

  const content =
    size === 'hero' ? (
      <div className="flex flex-col items-center text-center gap-3 select-none">
        <TechnacyRobotIcon className="w-40 h-40 sm:w-52 sm:h-52" animate={true} />
        <div
          className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-none"
          style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
        >
          <span className="text-white">Technacy </span>
          <span className="bg-gradient-to-r from-[#E8C766] via-[#D4AF37] to-[#C9A227] bg-clip-text text-transparent">
            AI
          </span>
        </div>
        <span className="text-sm sm:text-base font-bold text-[#D4AF37] tracking-normal">
          {BRAND.motto}
        </span>
      </div>
    ) : (
      <div
        className={`inline-flex ${
          variant === 'stacked' ? 'flex-col items-center text-center gap-2' : 'flex-row items-center gap-2.5'
        }`}
      >
        {RobotHead}
        <div className="flex flex-col leading-none">
          <span
            className={`${wordSize} font-extrabold tracking-tight`}
            style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
          >
            <span className="text-white">Technacy </span>
            <span className="bg-gradient-to-r from-[#E8C766] via-[#D4AF37] to-[#C9A227] bg-clip-text text-transparent">
              AI
            </span>
          </span>
          {showMotto && (
            <span className="text-[11px] sm:text-xs font-bold text-[#D4AF37] mt-1 tracking-normal">
              {BRAND.motto}
            </span>
          )}
        </div>
      </div>
    );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className="focus:outline-none">
        {content}
      </button>
    );
  }

  return content;
}

// ============================================================================
// DEMO BOOKING FORM
// ============================================================================
function DemoBookingForm({ preselectedService = 'Austin — Front Desk & Client Onboarding' }) {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    whatsapp: '',
    businessType: 'Hotel / Shortlet',
    serviceNeeded: preselectedService,
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, serviceNeeded: preselectedService }));
  }, [preselectedService]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name.';
    if (!formData.businessName.trim()) newErrors.businessName = 'Please enter your business name.';
    if (!formData.whatsapp.trim()) newErrors.whatsapp = 'Please enter your WhatsApp number.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    const text = `Hi Technacy AI, I would like to book a free demo.\nName: ${formData.name}\nBusiness: ${formData.businessName}\nWhatsApp: ${formData.whatsapp}\nType: ${formData.businessType}\nService: ${formData.serviceNeeded}\nMessage: ${formData.message || 'N/A'}`;
    window.open(getWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-[#111111] border-2 border-[#D4AF37] p-8 text-center space-y-4">
        <CheckCircle2 className="w-12 h-12 text-[#D4AF37] mx-auto" />
        <h3 className="text-2xl font-extrabold text-white" style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}>
          Demo Request Sent
        </h3>
        <p className="text-sm text-[#8A8A8A]">We will reply on WhatsApp within 24 hours.</p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-6 py-2.5 rounded-full bg-[#1A1A1A] text-white text-xs font-bold hover:text-[#D4AF37]"
        >
          Send Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl bg-[#111111] border border-[#1A1A1A] p-6 sm:p-8 space-y-5">
      <div>
        <h3
          className="text-2xl font-extrabold text-white"
          style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
        >
          Book a Free Demo
        </h3>
        <p className="text-sm text-[#8A8A8A] mt-1">
          Submit your details to open WhatsApp directly with our team.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">Name *</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your full name"
            className="w-full min-h-[44px] rounded-xl bg-black border border-[#1A1A1A] focus:border-[#D4AF37] px-4 py-3 text-sm text-white placeholder-[#8A8A8A] focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-[#E8C766] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">Business Name *</label>
          <input
            type="text"
            value={formData.businessName}
            onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
            placeholder="Your company or school"
            className="w-full min-h-[44px] rounded-xl bg-black border border-[#1A1A1A] focus:border-[#D4AF37] px-4 py-3 text-sm text-white placeholder-[#8A8A8A] focus:outline-none"
          />
          {errors.businessName && (
            <p className="mt-1.5 text-xs text-[#E8C766] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.businessName}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">WhatsApp Number *</label>
          <input
            type="tel"
            value={formData.whatsapp}
            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
            placeholder="+234 ..."
            className="w-full min-h-[44px] rounded-xl bg-black border border-[#1A1A1A] focus:border-[#D4AF37] px-4 py-3 text-sm text-white placeholder-[#8A8A8A] focus:outline-none"
          />
          {errors.whatsapp && (
            <p className="mt-1.5 text-xs text-[#E8C766] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.whatsapp}</span>
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">Business Type</label>
          <select
            value={formData.businessType}
            onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
            className="w-full min-h-[44px] rounded-xl bg-black border border-[#1A1A1A] focus:border-[#D4AF37] px-4 py-3 text-sm text-white focus:outline-none"
          >
            <option>Hotel / Shortlet</option>
            <option>School / Institute</option>
            <option>Shop / E-commerce</option>
            <option>Clinic / Hospital</option>
            <option>Church / NGO</option>
            <option>Real Estate</option>
            <option>Restaurant / Lounge</option>
            <option>Logistics / Dispatch</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">Service Needed</label>
        <select
          value={formData.serviceNeeded}
          onChange={(e) => setFormData({ ...formData, serviceNeeded: e.target.value })}
          className="w-full min-h-[44px] rounded-xl bg-black border border-[#1A1A1A] focus:border-[#D4AF37] px-4 py-3 text-sm text-white focus:outline-none"
        >
          <option>Austin — Front Desk & Client Onboarding</option>
          <option>AI Personal Assistant</option>
          <option>AI Content Creator</option>
          <option>AI Website Support Agent</option>
          <option>AI Receptionist</option>
          <option>AI Business Assistant</option>
          <option>AI Sales Agent</option>
          <option>AI Social Media Manager</option>
          <option>AI Lead Generator</option>
          <option>AI Video Editor</option>
          <option>Technacy Tutor</option>
          <option>Custom Development</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">Message (Optional)</label>
        <textarea
          rows={3}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell us what you want to automate or build."
          className="w-full rounded-xl bg-black border border-[#1A1A1A] focus:border-[#D4AF37] px-4 py-3 text-sm text-white placeholder-[#8A8A8A] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="btn-gold-shimmer w-full min-h-[48px] py-4 px-6 rounded-full font-bold text-black bg-gradient-to-r from-[#E8C766] via-[#D4AF37] to-[#C9A227] flex items-center justify-center gap-2"
      >
        <span>Book a Free Demo</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}

// ============================================================================
// FAQ ACCORDION
// ============================================================================
function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`rounded-2xl border transition-all duration-300 ${
              isOpen ? 'bg-[#111111] border-[#D4AF37]' : 'bg-[#111111] border-[#1A1A1A] hover:border-[#D4AF37]/50'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="w-full min-h-[56px] px-6 py-5 text-left flex items-center justify-between gap-4"
            >
              <span className="text-base sm:text-lg font-bold text-white">{item.question}</span>
              <Plus
                className={`w-5 h-5 text-[#D4AF37] flex-shrink-0 transition-transform duration-300 ${
                  isOpen ? 'rotate-45' : ''
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-6 pb-5 text-sm sm:text-base text-[#8A8A8A] leading-[1.7] border-t border-[#1A1A1A] pt-4">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [uiLang, setUiLang] = useState('EN');
  const [workerFilter, setWorkerFilter] = useState('All');
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [preselectedService, setPreselectedService] = useState('Austin — Front Desk & Client Onboarding');
  const [austinDrawerOpen, setAustinDrawerOpen] = useState(false);
  const [austinMessages, setAustinMessages] = useState([
    {
      from: 'ai',
      text: 'Hello! I am Austin, your Front Desk & Client Onboarding assistant at Technacy AI. How can I help you today?',
    },
  ]);

  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    // Set favicon & Apple/Meta app icon to the exact cropped icon file
    let favicon = document.querySelector("link[rel='icon']");
    if (!favicon) {
      favicon = document.createElement('link');
      favicon.rel = 'icon';
      document.head.appendChild(favicon);
    }
    favicon.href = BRAND.iconSrc;

    let appleIcon = document.querySelector("link[rel='apple-touch-icon']");
    if (!appleIcon) {
      appleIcon = document.createElement('link');
      appleIcon.rel = 'apple-touch-icon';
      document.head.appendChild(appleIcon);
    }
    appleIcon.href = BRAND.iconSrc;
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navigateTo = (page, sectionId = null) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBookDemo = (service = 'Austin — Front Desk & Client Onboarding') => {
    setPreselectedService(service);
    navigateTo('contact');
  };

  const filteredWorkers = AI_WORKERS.filter(
    (w) => workerFilter === 'All' || w.filterGroup === workerFilter
  );

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'solutions', label: 'Solutions' },
    { id: 'technacy-tutor', label: 'Technacy Tutor' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleAustinQuickReply = (q, a) => {
    setAustinMessages((prev) => [...prev, { from: 'user', text: q }, { from: 'ai', text: a }]);
  };

  return (
    <div
      className="min-h-screen bg-black text-white selection:bg-[#D4AF37] selection:text-black overflow-x-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <ScrollProgressBar />

      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }
        @keyframes floatDelayed1 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes floatDelayed2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(7px); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.82; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.03); }
        }
        @keyframes msgIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes antennaRing {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.28); opacity: 0.15; }
        }
        @keyframes eyePulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.82; }
        }
        @keyframes eyeBlink {
          0%, 46%, 52%, 100% { transform: scaleY(1); }
          49% { transform: scaleY(0.1); }
        }
        @keyframes orbitSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes floatCard1 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes floatCard2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(9px); }
        }
        @keyframes floatCard3 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes iconFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-2.5px); }
        }
        @keyframes iconPulseSoft {
          0%, 100% { transform: scale(1); opacity: 0.92; }
          50% { transform: scale(1.08); opacity: 1; }
        }
        @keyframes iconTilt {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-6deg); }
          75% { transform: rotate(6deg); }
        }
        /* Subtle global animation for all Lucide icons */
        svg.lucide {
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), filter 0.28s ease;
          transform-origin: center;
          animation: iconFloat 4.2s ease-in-out infinite;
        }
        button:hover svg.lucide,
        a:hover svg.lucide,
        .group:hover svg.lucide {
          transform: scale(1.16) rotate(-3deg);
          filter: drop-shadow(0 0 6px rgba(212, 175, 55, 0.45));
        }
        /* Stagger icon float slightly so icons feel alive and organic */
        svg.lucide:nth-of-type(2n) { animation-delay: 0.4s; }
        svg.lucide:nth-of-type(3n) { animation-delay: 0.9s; }
        .animate-icon-pulse { animation: iconPulseSoft 2.8s ease-in-out infinite; }
        .animate-icon-tilt { animation: iconTilt 3.6s ease-in-out infinite; }
        .animate-float-slow { animation: floatSlow 5.5s ease-in-out infinite; }
        .animate-float-delayed-1 { animation: floatDelayed1 6s ease-in-out 0.5s infinite; }
        .animate-float-delayed-2 { animation: floatDelayed2 6.5s ease-in-out 1s infinite; }
        .animate-float-card-1 { animation: floatCard1 4.6s ease-in-out infinite; }
        .animate-float-card-2 { animation: floatCard2 6.2s ease-in-out 0.4s infinite; }
        .animate-float-card-3 { animation: floatCard3 7.8s ease-in-out 0.9s infinite; }
        .animate-pulse-glow { animation: pulseGlow 3.6s ease-in-out infinite; }
        .animate-msg-in { animation: msgIn 0.28s ease-out forwards; }
        .animate-antenna-ring { transform-origin: 160px 52px; animation: antennaRing 2.4s ease-in-out infinite; }
        .animate-eye-pulse { animation: eyePulse 3.2s ease-in-out infinite; }
        .animate-eye-blink { animation: eyeBlink 4.8s ease-in-out infinite; }
        .animate-orbit-slow { animation: orbitSlow 18s linear infinite; }
        .btn-gold-shimmer {
          background-size: 200% auto;
          transition: all 0.3s ease;
        }
        .btn-gold-shimmer:hover {
          background-position: right center;
          box-shadow: 0 12px 35px rgba(212, 175, 55, 0.35);
          transform: translateY(-2px);
        }
        @media (prefers-reduced-motion: reduce) {
          svg.lucide,
          .animate-icon-pulse,
          .animate-icon-tilt,
          .animate-float-slow,
          .animate-float-delayed-1,
          .animate-float-delayed-2,
          .animate-float-card-1,
          .animate-float-card-2,
          .animate-float-card-3,
          .animate-pulse-glow,
          .animate-msg-in,
          .animate-antenna-ring,
          .animate-eye-pulse,
          .animate-eye-blink,
          .animate-orbit-slow {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* ====================================================================
          STICKY GLASSMORPHIC NAVBAR
      ==================================================================== */}
      <header className="sticky top-0 z-50 bg-black/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <TechnacyLogo size="md" onClick={() => navigateTo('home')} />

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                    active ? 'text-[#D4AF37] bg-[#111111]' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <div className="inline-flex p-1 rounded-full bg-[#111111] border border-[#1A1A1A]">
              {['EN', 'PID', 'FR'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setUiLang(code)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${
                    uiLang === code ? 'bg-[#D4AF37] text-black' : 'text-[#8A8A8A] hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => handleBookDemo('Austin — Front Desk & Client Onboarding')}
              className="btn-gold-shimmer min-h-[42px] px-5 rounded-full text-xs font-bold text-black bg-gradient-to-r from-[#E8C766] via-[#D4AF37] to-[#C9A227]"
            >
              Book a Free Demo
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Toggle Menu"
            className="lg:hidden w-11 h-11 rounded-xl bg-[#111111] border border-[#1A1A1A] flex flex-col items-center justify-center gap-1.5 text-white"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-[#D4AF37]" />
            ) : (
              <>
                <span className="w-5 h-0.5 bg-white rounded-full" />
                <span className="w-5 h-0.5 bg-[#D4AF37] rounded-full" />
                <span className="w-3.5 h-0.5 bg-white rounded-full self-end mr-3" />
              </>
            )}
          </button>
        </div>
      </header>

      {/* ====================================================================
          FULL-SCREEN EXECUTIVE MOBILE MENU
      ==================================================================== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col justify-between p-6 overflow-y-auto lg:hidden">
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#1A1A1A]">
              <TechnacyLogo size="md" onClick={() => navigateTo('home')} />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close Menu"
                className="w-11 h-11 rounded-xl bg-[#111111] border border-[#1A1A1A] flex items-center justify-center text-[#D4AF37]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-2 py-5 border-b border-[#1A1A1A]">
              {[
                { code: 'EN', label: 'EN' },
                { code: 'PID', label: 'Pidgin' },
                { code: 'FR', label: 'FR' },
              ].map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setUiLang(l.code)}
                  className={`min-h-[40px] px-4 rounded-full text-xs font-bold border ${
                    uiLang === l.code
                      ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                      : 'bg-[#111111] text-[#8A8A8A] border-[#1A1A1A]'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <nav className="py-4 space-y-2">
              {navItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`w-full min-h-[52px] px-4 rounded-2xl border flex items-center justify-between text-left ${
                    activePage === item.id
                      ? 'bg-[#111111] border-[#D4AF37] text-[#D4AF37]'
                      : 'bg-[#111111]/60 border-[#1A1A1A] text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-[#D4AF37]">0{idx + 1}</span>
                    <span className="text-lg font-bold">{item.label}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8A8A8A]" />
                </button>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#1A1A1A] space-y-3">
            <button
              type="button"
              onClick={() => handleBookDemo('Austin — Front Desk & Client Onboarding')}
              className="w-full min-h-[48px] rounded-full font-bold text-sm text-black bg-gradient-to-r from-[#E8C766] via-[#D4AF37] to-[#C9A227]"
            >
              Book a Free Demo
            </button>
            <a
              href={getWhatsAppUrl('Hi Technacy AI, I would like to chat on WhatsApp')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] rounded-full font-bold text-sm text-white border border-white/25 flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-[#25D366]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      {/* ====================================================================
          PAGE: HOME (/)
      ==================================================================== */}
      {activePage === 'home' && (
        <main className="bg-black">
          {/* HERO */}
          <section className="relative py-16 sm:py-24 border-b border-[#1A1A1A] overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #1A1A1A 1px, transparent 1px), linear-gradient(to bottom, #1A1A1A 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 65% 50% at 50% 0%, rgba(212,175,55,0.16) 0%, rgba(0,0,0,0) 70%)',
              }}
            />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-6 space-y-6">
                  <h1
                    className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.06]"
                    style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
                  >
                    AI Workers That Work While You Sleep.
                  </h1>
                  <p className="text-xl sm:text-2xl font-bold text-[#D4AF37] tracking-normal">
                    {BRAND.motto}
                  </p>
                  <p className="text-base sm:text-lg text-[#8A8A8A] leading-[1.7]">
                    Technacy AI builds AI receptionists, sales agents, support agents, lead finders, and Technacy Tutor that answer customers on WhatsApp, book appointments, follow up leads, and help learners — 24/7 in English, Pidgin, and French.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3.5">
                    <button
                      type="button"
                      onClick={() => handleBookDemo('Austin — Front Desk & Client Onboarding')}
                      className="btn-gold-shimmer min-h-[48px] px-7 py-4 rounded-full font-bold text-black bg-gradient-to-r from-[#E8C766] via-[#D4AF37] to-[#C9A227] inline-flex items-center justify-center gap-2"
                    >
                      <span>Book a Free Demo</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('products')}
                      className="min-h-[48px] px-7 py-4 rounded-full font-bold text-white border border-white/25 hover:border-[#D4AF37] transition-all inline-flex items-center justify-center gap-2"
                    >
                      <span>See AI Workers</span>
                    </button>
                    <a
                      href={getWhatsAppUrl('Hi Technacy AI, I would like to chat on WhatsApp')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] px-6 py-4 rounded-full font-bold text-[#D4AF37] hover:text-white transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4 text-[#25D366]" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-6">
                  <HeroRobotVisual />
                </div>
              </div>
            </div>
          </section>

          {/* GOLD STATS BAR */}
          <section className="py-10 bg-[#111111] border-b border-[#1A1A1A]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div className="space-y-1">
                <p className="text-3xl sm:text-4xl font-extrabold text-[#D4AF37]" style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}>
                  24/7
                </p>
                <p className="text-xs font-bold uppercase tracking-wider text-white">Always Available</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl sm:text-4xl font-extrabold text-[#D4AF37]" style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}>
                  <AnimatedStatValue target={3} />
                </p>
                <p className="text-xs font-bold uppercase tracking-wider text-white">Languages (EN • Pidgin • FR)</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl sm:text-4xl font-extrabold text-[#D4AF37]" style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}>
                  <AnimatedStatValue target={10} />
                </p>
                <p className="text-xs font-bold uppercase tracking-wider text-white">AI Workers + Technacy Tutor</p>
              </div>
            </div>
          </section>

          {/* THE DAILY LEAK */}
          <section className="py-20 bg-black border-b border-[#1A1A1A]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeading
                eyebrow="— THE DAILY LEAK —"
                title="Your business is losing customers while you sleep."
                subtitle="Every unanswered WhatsApp message goes straight to your fastest competitor."
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    num: '01',
                    icon: MessageSquare,
                    title: 'Missed WhatsApp Messages',
                    text: 'Customers message at 9 PM, on Sundays, or during rush hours. By morning, they have already paid someone else.',
                  },
                  {
                    num: '02',
                    icon: Clock,
                    title: 'Slow Follow-Up',
                    text: 'Prospects ask for prices and go quiet. Without consistent follow-ups, warm leads turn cold and disappear.',
                  },
                  {
                    num: '03',
                    icon: Users,
                    title: 'Staff Overwhelmed',
                    text: 'Your team repeats the same prices, account numbers, and directions dozens of times a day instead of closing real deals.',
                  },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <Reveal key={item.num} delay={idx * 80}>
                      <SpotlightCard className="p-7 h-full">
                        <div>
                          <div className="flex items-center justify-between mb-5">
                            <div className="w-11 h-11 rounded-xl bg-black border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-extrabold text-[#D4AF37]">{item.num}</span>
                          </div>
                          <h3 className="text-xl font-extrabold text-white mb-2" style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}>
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#8A8A8A] leading-[1.7]">{item.text}</p>
                        </div>
                      </SpotlightCard>
                    </Reveal>
                  );
                })}
              </div>
              <div className="mt-10 rounded-2xl bg-[#111111] border border-[#D4AF37]/50 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-white" style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}>
                    Technacy AI fixes it.
                  </p>
                  <p className="text-sm text-[#8A8A8A]">Deploy your AI workers on WhatsApp and stop missing warm leads.</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleBookDemo('Austin — Front Desk & Client Onboarding')}
                  className="btn-gold-shimmer min-h-[46px] px-6 rounded-full font-bold text-xs text-black bg-gradient-to-r from-[#E8C766] via-[#D4AF37] to-[#C9A227] inline-flex items-center gap-2"
                >
                  <span>Book a Free Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>

          {/* 10 AI WORKERS */}
          <section id="workers" className="py-20 bg-[#111111]/40 border-b border-[#1A1A1A]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeading
                eyebrow="10 AI WORKERS"
                title="Hire One Worker or Build Your Full Team"
                subtitle="Separate pricing per worker. Quarterly (10% off) and Annual (2 months free)."
              />

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
                <div className="flex flex-wrap justify-center gap-2">
                  {WORKER_FILTER_GROUPS.map((group) => (
                    <button
                      key={group}
                      type="button"
                      onClick={() => setWorkerFilter(group)}
                      className={`min-h-[40px] px-4 rounded-full text-xs font-bold transition-colors ${
                        workerFilter === group
                          ? 'bg-[#D4AF37] text-black'
                          : 'bg-[#111111] border border-[#1A1A1A] text-[#8A8A8A] hover:text-white'
                      }`}
                    >
                      {group}
                    </button>
                  ))}
                </div>
                <div className="inline-flex p-1 rounded-full bg-[#111111] border border-[#1A1A1A]">
                  {[
                    { id: 'monthly', label: 'Monthly' },
                    { id: 'quarterly', label: 'Quarterly (-10%)' },
                    { id: 'annual', label: 'Annual (2 mo free)' },
                  ].map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBillingCycle(b.id)}
                      className={`min-h-[38px] px-3.5 rounded-full text-[11px] font-bold transition-colors ${
                        billingCycle === b.id ? 'bg-white text-black' : 'text-[#8A8A8A] hover:text-white'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredWorkers.map((worker) => (
                  <WorkerCard key={worker.id} worker={worker} billingCycle={billingCycle} />
                ))}
              </div>
            </div>
          </section>

          {/* ANIMATED CONVERSATIONS */}
          <section className="py-20 bg-black border-b border-[#1A1A1A]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <AnimatedConversationDemo onBookDemo={handleBookDemo} />
            </div>
          </section>

          {/* CLIENT RESULTS / TESTIMONIALS */}
          <section className="py-20 bg-[#111111]/40 border-b border-[#1A1A1A]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeading
                eyebrow="— CLIENT RESULTS —"
                title="Built for Businesses That Move Fast"
                subtitle="See how founders and managers across Nigeria and West Africa use Technacy AI daily."
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {TESTIMONIALS.map((t) => (
                  <SpotlightCard key={t.id} className="p-7">
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: t.rating }).map((_, idx) => (
                            <Star key={idx} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                          ))}
                        </div>
                        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-black border border-[#D4AF37]/40 text-[#D4AF37]">
                          {t.badge}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-white/90 leading-[1.7]">{t.quote}</p>
                      <div className="pt-4 border-t border-[#1A1A1A] flex items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-extrabold text-white">{t.name}</p>
                          <p className="text-xs text-[#8A8A8A]">{t.role}</p>
                        </div>
                        <span className="text-[11px] font-bold text-[#D4AF37]">{t.status}</span>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-20 bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
              <FAQAccordion />
            </div>
          </section>
        </main>
      )}

      {/* ====================================================================
          PAGE: PRODUCTS (/products)
      ==================================================================== */}
      {activePage === 'products' && (
        <main className="py-16 sm:py-24 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <SectionHeading
              eyebrow="PRODUCTS"
              title="All 10 AI Workers"
              subtitle="Separate pricing per worker. Choose Monthly, Quarterly (10% off), or Annual (2 months free)."
            />
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap justify-center gap-2">
                {WORKER_FILTER_GROUPS.map((group) => (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setWorkerFilter(group)}
                    className={`min-h-[40px] px-4 rounded-full text-xs font-bold transition-colors ${
                      workerFilter === group
                        ? 'bg-[#D4AF37] text-black'
                        : 'bg-[#111111] border border-[#1A1A1A] text-[#8A8A8A] hover:text-white'
                    }`}
                  >
                    {group}
                  </button>
                ))}
              </div>
              <div className="inline-flex p-1 rounded-full bg-[#111111] border border-[#1A1A1A]">
                {[
                  { id: 'monthly', label: 'Monthly' },
                  { id: 'quarterly', label: 'Quarterly (-10%)' },
                  { id: 'annual', label: 'Annual (2 mo free)' },
                ].map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBillingCycle(b.id)}
                    className={`min-h-[38px] px-3.5 rounded-full text-[11px] font-bold transition-colors ${
                      billingCycle === b.id ? 'bg-white text-black' : 'text-[#8A8A8A] hover:text-white'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredWorkers.map((worker) => (
                <WorkerCard key={worker.id} worker={worker} billingCycle={billingCycle} />
              ))}
            </div>
          </div>
        </main>
      )}

      {/* ====================================================================
          PAGE: SOLUTIONS (/solutions)
      ==================================================================== */}
      {activePage === 'solutions' && (
        <main className="py-16 sm:py-24 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <SectionHeading
              eyebrow="SOLUTIONS"
              title="8 Industry Workflows"
              subtitle="See how Nigerian businesses use Technacy AI to turn WhatsApp inquiries into booked customers."
            />

            {/* QUALITY SERVICES OVERVIEW */}
            <div className="space-y-8">
              <div className="text-center max-w-2xl mx-auto">
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#D4AF37] mb-2">
                  OUR SERVICES
                </span>
                <h2
                  className="text-2xl sm:text-3xl font-extrabold text-white"
                  style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
                >
                  Quality Services Built for Real Business Growth
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    icon: MessageSquare,
                    title: 'WhatsApp AI Automation',
                    text: 'Deploy reliable AI receptionists and support agents directly inside WhatsApp to answer FAQs, share pricing, and capture bookings 24/7.',
                  },
                  {
                    icon: TrendingUp,
                    title: 'AI Sales & Lead Qualification',
                    text: 'Turn cold inquiries into warm prospects. Our AI Sales and Lead Generator agents qualify budgets, follow up consistently, and hand off ready buyers.',
                  },
                  {
                    icon: Code2,
                    title: 'Custom Web & App Development',
                    text: 'Modern responsive websites, client portals, internal business systems, and full SaaS platforms tailored to your exact operations.',
                  },
                  {
                    icon: Headphones,
                    title: 'Customer Support & Onboarding',
                    text: 'Anchored by Austin, our front desk agent, we help you onboard clients smoothly and route complex requests to the right human team member.',
                  },
                  {
                    icon: GraduationCap,
                    title: 'AI Education & Tutoring',
                    text: 'With Technacy Tutor on WhatsApp, schools, parents, and learners get affordable 24/7 study help in English, Pidgin, and French.',
                  },
                  {
                    icon: Megaphone,
                    title: 'Content & Social Media AI',
                    text: 'Stay visible online with AI Content Creators, Social Media Managers, and Video Editors that produce captions, scripts, and short-form reels.',
                  },
                ].map((srv) => {
                  const SrvIcon = srv.icon;
                  return (
                    <SpotlightCard key={srv.title} className="p-6 h-full">
                      <div>
                        <div className="w-11 h-11 rounded-xl bg-black border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] mb-4">
                          <SrvIcon className="w-5 h-5" />
                        </div>
                        <h3
                          className="text-lg font-extrabold text-white mb-2"
                          style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
                        >
                          {srv.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#8A8A8A] leading-[1.7]">{srv.text}</p>
                      </div>
                    </SpotlightCard>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {INDUSTRY_SOLUTIONS.map((sol) => {
                const Icon = sol.icon;
                return (
                  <SpotlightCard key={sol.id} className="p-7">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="w-11 h-11 rounded-xl bg-black border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-black border border-[#1A1A1A] text-[#D4AF37]">
                          {sol.recommendedWorker}
                        </span>
                      </div>
                      <h3 className="text-2xl font-extrabold text-white" style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}>
                        {sol.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#8A8A8A] leading-[1.7]">
                        <strong className="text-white">Challenge: </strong>{sol.pain}
                      </p>
                      <p className="text-xs sm:text-sm text-white/90 leading-[1.7]">
                        <strong className="text-[#D4AF37]">AI Fix: </strong>{sol.fix}
                      </p>
                      <div className="pt-3 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                        {sol.flow.map((step, idx) => (
                          <React.Fragment key={idx}>
                            <span className="px-2.5 py-1 rounded-full bg-black border border-[#1A1A1A] text-white">
                              {step}
                            </span>
                            {idx < sol.flow.length - 1 && <ArrowRight className="w-3 h-3 text-[#D4AF37]" />}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>

            {/* HOW WE DELIVER */}
            <div className="space-y-8 pt-4">
              <SectionHeading
                eyebrow="HOW WE DELIVER"
                title="From Idea to Live Automation"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { step: '01', title: 'Discovery Call', text: 'We map your daily workflow, bottlenecks, and customer journey.' },
                  { step: '02', title: 'Custom Setup', text: 'We configure your AI worker prompts, pricing, FAQs, and WhatsApp flow.' },
                  { step: '03', title: 'Testing & Launch', text: 'We test replies in English, Pidgin, and French before going live.' },
                  { step: '04', title: 'Ongoing Support', text: 'Continuous updates and human-first support as your business grows.' },
                ].map((item) => (
                  <SpotlightCard key={item.step} className="p-6">
                    <div>
                      <span className="text-xs font-extrabold text-[#D4AF37]">{item.step}</span>
                      <h3
                        className="text-lg font-extrabold text-white mt-2 mb-2"
                        style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#8A8A8A] leading-[1.7]">{item.text}</p>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>

            {/* BOTTOM CTA */}
            <div className="rounded-2xl bg-[#111111] border border-[#D4AF37]/40 p-8 sm:p-10 text-center space-y-5">
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-white"
                style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
              >
                Not Sure Which Solution Fits Your Business?
              </h2>
              <p className="text-sm sm:text-base text-[#8A8A8A] max-w-2xl mx-auto">
                Book a free demo or message us on WhatsApp and Austin will guide you to the right AI worker or custom service.
              </p>
              <div className="flex flex-wrap justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleBookDemo('Austin — Front Desk & Client Onboarding')}
                  className="btn-gold-shimmer min-h-[48px] px-7 rounded-full font-bold text-sm text-black bg-gradient-to-r from-[#E8C766] via-[#D4AF37] to-[#C9A227] inline-flex items-center gap-2"
                >
                  <span>Book a Free Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={getWhatsAppUrl('Hi Technacy AI, I want to discuss the best solution for my business')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-7 rounded-full font-bold text-sm text-white border border-white/25 hover:border-[#25D366] inline-flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-[#25D366]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ====================================================================
          PAGE: TECHNACY TUTOR (/technacy-tutor)
      ==================================================================== */}
      {activePage === 'technacy-tutor' && (
        <main className="py-16 sm:py-24 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <SectionHeading
              eyebrow="TECHNACY TUTOR"
              title="AI Tutoring on WhatsApp"
              subtitle="Separate monthly plans designed for students, learners, and educators across English, Pidgin, and French."
            />

            {/* INTRO WRITEUP */}
            <div className="max-w-4xl mx-auto rounded-2xl bg-[#111111] border border-[#1A1A1A] p-7 sm:p-10 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#D4AF37]">
                <GraduationCap className="w-4 h-4" />
                <span>Your Personal 24/7 Study Companion</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-white"
                style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
              >
                Learning Made Simple, Inside the App You Already Use
              </h2>
              <p className="text-sm sm:text-base text-[#8A8A8A] leading-[1.75]">
                <strong className="text-white">Technacy Tutor</strong> brings learners step-by-step academic support directly to WhatsApp—no extra apps to download and no heavy data usage. Whether a Primary pupil needs gentle homework guidance, a Secondary student is revising for exams, a University undergraduate is breaking down complex topics, or an Educator wants to draft lesson notes faster, Technacy Tutor adapts to every level in <strong className="text-white">English, Pidgin, or French</strong>.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {[
                  { icon: BookOpen, title: 'Step-by-Step Help', desc: 'Clear explanations and worked examples instead of confusing jargon.' },
                  { icon: Clock, title: 'Available 24/7', desc: 'Study early in the morning, after school, or late before exams.' },
                  { icon: Globe, title: '3 Languages', desc: 'Ask questions comfortably in English, Pidgin, or French.' },
                ].map((f) => {
                  const FIcon = f.icon;
                  return (
                    <div key={f.title} className="rounded-xl bg-black border border-[#1A1A1A] p-4 space-y-2">
                      <FIcon className="w-5 h-5 text-[#D4AF37]" />
                      <p className="text-sm font-extrabold text-white">{f.title}</p>
                      <p className="text-xs text-[#8A8A8A] leading-relaxed">{f.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4 MONTHLY PRICING CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {TECHNACY_TUTOR_PLANS.map((plan) => (
                <SpotlightCard key={plan.id} highlight={plan.popular} className="p-6">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-2xl font-extrabold text-white" style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}>
                          {plan.tier}
                        </h3>
                        <p className="text-xs font-semibold text-[#D4AF37]">{plan.audience}</p>
                      </div>
                      {plan.popular && (
                        <span className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#D4AF37] text-black">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="text-3xl font-extrabold text-white my-4" style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}>
                      {formatNaira(plan.priceMonthly)}
                      <span className="text-xs font-medium text-[#8A8A8A]"> / month</span>
                    </p>
                    <p className="text-sm text-[#8A8A8A] leading-[1.7] mb-4">{plan.description}</p>
                    <ul className="space-y-2 mb-6">
                      {plan.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-white/90">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={getWhatsAppUrl(`Hi Technacy AI, I want to start the Technacy Tutor ${plan.tier} plan (${formatNaira(plan.priceMonthly)}/month)`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full min-h-[44px] py-3 rounded-full font-bold text-xs flex items-center justify-center gap-2 transition-colors ${
                      plan.popular ? 'bg-[#D4AF37] text-black hover:bg-[#C9A227]' : 'bg-[#1A1A1A] text-white hover:bg-[#D4AF37] hover:text-black'
                    }`}
                  >
                    <span>Start on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </SpotlightCard>
              ))}
            </div>

            {/* HOW IT WORKS */}
            <div className="space-y-8 pt-4">
              <SectionHeading eyebrow="HOW IT WORKS" title="Start Learning in 3 Simple Steps" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { step: '01', title: 'Pick Your Plan', text: 'Choose Primary, Secondary, University, or Educator based on your learning or teaching goals.' },
                  { step: '02', title: 'Activate on WhatsApp', text: 'Tap "Start on WhatsApp" above and our team will activate your Technacy Tutor access quickly.' },
                  { step: '03', title: 'Ask Anything Anytime', text: 'Send questions, homework topics, or lesson ideas and receive clear, guided answers 24/7.' },
                ].map((item) => (
                  <SpotlightCard key={item.step} className="p-6">
                    <div>
                      <span className="text-xs font-extrabold text-[#D4AF37]">{item.step}</span>
                      <h3 className="text-lg font-extrabold text-white mt-2 mb-2" style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}>
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#8A8A8A] leading-[1.7]">{item.text}</p>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ====================================================================
          PAGE: PRICING (/pricing)
      ==================================================================== */}
      {activePage === 'pricing' && (
        <main className="py-16 sm:py-24 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
            <div>
              <SectionHeading
                eyebrow="PRICING"
                title="Transparent Pricing for Every Plan"
                subtitle="10 AI Workers (Monthly / Quarterly 10% off / Annual 2 months free), Technacy Tutor, and Custom Development."
              />
              <div className="flex justify-center mb-10">
                <div className="inline-flex p-1 rounded-full bg-[#111111] border border-[#1A1A1A]">
                  {[
                    { id: 'monthly', label: 'Monthly' },
                    { id: 'quarterly', label: 'Quarterly (10% off)' },
                    { id: 'annual', label: 'Annual (2 months free)' },
                  ].map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBillingCycle(b.id)}
                      className={`min-h-[40px] px-4 rounded-full text-xs font-bold transition-colors ${
                        billingCycle === b.id ? 'bg-[#D4AF37] text-black' : 'text-[#8A8A8A] hover:text-white'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {AI_WORKERS.map((worker) => (
                  <WorkerCard key={worker.id} worker={worker} billingCycle={billingCycle} />
                ))}
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="CUSTOM DEVELOPMENT"
                title="Tailored Systems & Platforms"
                subtitle="Final quote after a free discovery call. 50% deposit to start, 50% on delivery."
              />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {CUSTOM_DEV_TIERS.map((tier) => (
                  <SpotlightCard key={tier.title} highlight={tier.featured} className="p-7">
                    <div>
                      <h3 className="text-xl font-extrabold text-white mb-2" style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}>
                        {tier.title}
                      </h3>
                      <p className="text-2xl font-extrabold text-[#D4AF37] mb-4" style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}>
                        {tier.range}
                      </p>
                      <p className="text-sm text-[#8A8A8A] leading-[1.7] mb-5">{tier.description}</p>
                      <ul className="space-y-2 mb-6">
                        {tier.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-white/90">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleBookDemo('Custom Development')}
                      className="w-full min-h-[44px] py-3 rounded-full font-bold text-xs bg-[#1A1A1A] text-white hover:bg-[#D4AF37] hover:text-black transition-colors"
                    >
                      Book Discovery Call
                    </button>
                  </SpotlightCard>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading eyebrow="FAQ" title="Pricing & Billing Questions" />
              <FAQAccordion />
            </div>
          </div>
        </main>
      )}

      {/* ====================================================================
          PAGE: ABOUT US (/about)
      ==================================================================== */}
      {activePage === 'about' && (
        <main className="bg-black">
          {/* ABOUT HERO WITH AUSTIN MASCOT VISUAL */}
          <section className="relative py-16 sm:py-24 border-b border-[#1A1A1A] overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #1A1A1A 1px, transparent 1px), linear-gradient(to bottom, #1A1A1A 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 60% 50% at 75% 30%, rgba(212,175,55,0.14) 0%, rgba(0,0,0,0) 70%)',
              }}
            />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-6 space-y-6">
                  <span className="inline-block text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-[#D4AF37]">
                    ABOUT TECHNACY AI
                  </span>
                  <h1
                    className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08]"
                    style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
                  >
                    Built in Nigeria, for Africa and the World.
                  </h1>
                  <p className="text-xl sm:text-2xl font-bold text-[#D4AF37] tracking-normal">
                    {BRAND.motto}
                  </p>
                  <p className="text-base sm:text-lg text-[#8A8A8A] leading-[1.7]">
                    Technacy AI exists to help growing businesses and learners harness practical, reliable AI directly inside WhatsApp and modern web platforms. From <strong className="text-white">Austin</strong>, our front desk and client onboarding agent, to our full suite of 10 AI Workers and <strong className="text-white">Technacy Tutor</strong>, we make automation simple, accessible, and built for real daily workflows.
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
                    <button
                      type="button"
                      onClick={() => handleBookDemo('Austin — Front Desk & Client Onboarding')}
                      className="btn-gold-shimmer min-h-[48px] px-7 py-4 rounded-full font-bold text-black bg-gradient-to-r from-[#E8C766] via-[#D4AF37] to-[#C9A227] inline-flex items-center justify-center gap-2"
                    >
                      <span>Book a Free Demo</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href={getWhatsAppUrl('Hi Technacy AI, I would like to learn more about your company')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] px-7 py-4 rounded-full font-bold text-white border border-white/25 hover:border-[#25D366] transition-all inline-flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4 text-[#25D366]" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <HeroRobotVisual />
                </div>
              </div>
            </div>
          </section>

          {/* MISSION & VISION */}
          <section className="py-20 bg-[#111111]/40 border-b border-[#1A1A1A]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Reveal>
                  <SpotlightCard className="p-8 h-full">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-black border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] mb-5">
                        <Target className="w-6 h-6" />
                      </div>
                      <h2
                        className="text-2xl sm:text-3xl font-extrabold text-white mb-3"
                        style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
                      >
                        Our Mission
                      </h2>
                      <p className="text-sm sm:text-base text-[#8A8A8A] leading-[1.75]">
                        To equip Nigerian, African, and global businesses and learners with practical AI workers and tutors that save time, capture opportunities around the clock, and speak the languages real people use—English, Pidgin, and French.
                      </p>
                    </div>
                  </SpotlightCard>
                </Reveal>
                <Reveal delay={100}>
                  <SpotlightCard className="p-8 h-full">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-black border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] mb-5">
                        <Eye className="w-6 h-6" />
                      </div>
                      <h2
                        className="text-2xl sm:text-3xl font-extrabold text-white mb-3"
                        style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
                      >
                        Our Vision
                      </h2>
                      <p className="text-sm sm:text-base text-[#8A8A8A] leading-[1.75]">
                        To become the most trusted AI automation and education platform across Africa and beyond—where every business can deploy a reliable AI team and every student can access affordable tutoring from their phone.
                      </p>
                    </div>
                  </SpotlightCard>
                </Reveal>
              </div>
            </div>
          </section>

          {/* CORE VALUES */}
          <section className="py-20 bg-black border-b border-[#1A1A1A]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeading
                eyebrow="OUR VALUES"
                title="What Drives Technacy AI"
                subtitle="Four principles behind every AI worker, lesson, and custom system we build."
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {CORE_VALUES.map((val, idx) => {
                  const Icon = val.icon;
                  return (
                    <Reveal key={val.title} delay={idx * 70}>
                      <SpotlightCard className="p-6 h-full">
                        <div>
                          <div className="w-11 h-11 rounded-xl bg-black border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] mb-4">
                            <Icon className="w-5 h-5" />
                          </div>
                          <h3
                            className="text-xl font-extrabold text-white mb-2"
                            style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
                          >
                            {val.title}
                          </h3>
                          <p className="text-sm text-[#8A8A8A] leading-[1.7]">{val.description}</p>
                        </div>
                      </SpotlightCard>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* WHAT WE BUILD */}
          <section className="py-20 bg-[#111111]/40 border-b border-[#1A1A1A]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeading
                eyebrow="WHAT WE BUILD"
                title="Three Pillars of Technacy AI"
              />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <SpotlightCard className="p-7">
                  <div>
                    <Layers className="w-7 h-7 text-[#D4AF37] mb-4" />
                    <h3 className="text-xl font-extrabold text-white mb-2" style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}>
                      10 AI Workers
                    </h3>
                    <p className="text-sm text-[#8A8A8A] leading-[1.7] mb-5">
                      Separate, transparent plans for sales, support, operations, and content—anchored by Austin, our free front desk and onboarding agent for clients.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('products')}
                    className="text-xs font-bold text-[#D4AF37] inline-flex items-center gap-1.5 hover:underline"
                  >
                    <span>Explore AI Workers</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </SpotlightCard>

                <SpotlightCard className="p-7">
                  <div>
                    <GraduationCap className="w-7 h-7 text-[#D4AF37] mb-4" />
                    <h3 className="text-xl font-extrabold text-white mb-2" style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}>
                      Technacy Tutor
                    </h3>
                    <p className="text-sm text-[#8A8A8A] leading-[1.7] mb-5">
                      Our separate WhatsApp AI tutoring product for Primary, Secondary, University learners, and Educators across English, Pidgin, and French.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('technacy-tutor')}
                    className="text-xs font-bold text-[#D4AF37] inline-flex items-center gap-1.5 hover:underline"
                  >
                    <span>View Tutor Plans</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </SpotlightCard>

                <SpotlightCard className="p-7">
                  <div>
                    <Code2 className="w-7 h-7 text-[#D4AF37] mb-4" />
                    <h3 className="text-xl font-extrabold text-white mb-2" style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}>
                      Custom Development
                    </h3>
                    <p className="text-sm text-[#8A8A8A] leading-[1.7] mb-5">
                      Tailored automation, AI agents, web apps, business systems, and full SaaS platforms scoped through a free discovery call.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleBookDemo('Custom Development')}
                    className="text-xs font-bold text-[#D4AF37] inline-flex items-center gap-1.5 hover:underline"
                  >
                    <span>Book Discovery Call</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </SpotlightCard>
              </div>
            </div>
          </section>

          {/* HEADQUARTERS */}
          <section className="py-16 bg-black">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-2xl bg-[#111111] border border-[#D4AF37]/40 p-8 text-center space-y-4">
                <MapPin className="w-8 h-8 text-[#D4AF37] mx-auto" />
                <h2
                  className="text-2xl sm:text-3xl font-extrabold text-white"
                  style={{ fontFamily: "'Space Grotesk', 'Sora', sans-serif" }}
                >
                  Visit or Reach Us in Lagos
                </h2>
                <p className="text-sm sm:text-base text-white font-semibold">{BRAND.location}</p>
                <p className="text-sm text-[#8A8A8A]">
                  WhatsApp: <span className="text-white font-semibold">{BRAND.whatsappNumber}</span> • Email:{' '}
                  <a href={`mailto:${BRAND.email}`} className="text-[#D4AF37] font-semibold">
                    {BRAND.email}
                  </a>
                </p>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ====================================================================
          PAGE: CONTACT (/contact)
      ==================================================================== */}
      {activePage === 'contact' && (
        <main className="py-16 sm:py-24 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="CONTACT"
              title="Book a Free Demo or Message Us"
              subtitle="Reach Technacy AI directly on WhatsApp or email."
            />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7">
                <DemoBookingForm preselectedService={preselectedService} />
              </div>
              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-2xl bg-[#111111] border-2 border-[#D4AF37] p-7 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">WhatsApp</span>
                  <p className="text-xl font-extrabold text-white">{BRAND.whatsappNumber}</p>
                  <a
                    href={getWhatsAppUrl('Hi Technacy AI, I would like to book a free demo')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-shimmer w-full min-h-[48px] rounded-full font-bold text-sm text-black bg-[#D4AF37] flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
                <div className="rounded-2xl bg-[#111111] border border-[#1A1A1A] p-7 space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#D4AF37] mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#8A8A8A]">Email</p>
                      <a href={`mailto:${BRAND.email}`} className="text-base font-bold text-white hover:text-[#D4AF37]">
                        {BRAND.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#D4AF37] mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#8A8A8A]">Location</p>
                      <p className="text-base font-bold text-white">{BRAND.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ====================================================================
          LEGAL PAGE: PRIVACY POLICY (/privacy)
      ==================================================================== */}
      {activePage === 'privacy' && (
        <main className="py-16 sm:py-24 bg-black">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="space-y-3 border-b border-[#1A1A1A] pb-6">
              <div className="inline-flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
                <Lock className="w-4 h-4" />
                <span>Public Legal Policy</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Privacy Policy</h1>
              <p className="text-sm text-[#8A8A8A]">Effective Date: 2026 • Technacy AI</p>
            </div>
            <div className="space-y-6 text-sm sm:text-base text-[#8A8A8A] leading-[1.7]">
              <section className="space-y-2">
                <h2 className="text-lg font-bold text-white">1. Data We Collect</h2>
                <p>When you interact with Technacy AI websites, WhatsApp services, or AI workers, we may collect your phone number, messages submitted through our channels, and basic usage data required to operate and improve the service.</p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-bold text-white">2. How We Use Data</h2>
                <p>Data is used solely to deliver requested AI automation, onboarding, customer support, Technacy Tutor responses, and service communications.</p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-bold text-white">3. No Selling of Data</h2>
                <p>Technacy AI does not sell, rent, or trade personal data to third parties.</p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-bold text-white">4. Service Providers</h2>
                <p>To run our services, data may be processed securely by our hosting, messaging (including WhatsApp), and AI infrastructure providers strictly for service delivery.</p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-bold text-white">5. Contact</h2>
                <p>For privacy inquiries, email <a href={`mailto:${BRAND.email}`} className="text-[#D4AF37] font-bold">{BRAND.email}</a>.</p>
              </section>
            </div>
          </div>
        </main>
      )}

      {/* ====================================================================
          LEGAL PAGE: TERMS OF SERVICE (/terms)
      ==================================================================== */}
      {activePage === 'terms' && (
        <main className="py-16 sm:py-24 bg-black">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="space-y-3 border-b border-[#1A1A1A] pb-6">
              <div className="inline-flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
                <FileText className="w-4 h-4" />
                <span>Public Legal Policy</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Terms of Service</h1>
              <p className="text-sm text-[#8A8A8A]">Effective Date: 2026 • Technacy AI</p>
            </div>
            <div className="space-y-6 text-sm sm:text-base text-[#8A8A8A] leading-[1.7]">
              <section className="space-y-2">
                <h2 className="text-lg font-bold text-white">1. Lawful Use</h2>
                <p>You agree to use Technacy AI services only for lawful purposes and in compliance with applicable messaging and business regulations.</p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-bold text-white">2. No Abuse or Spam</h2>
                <p>Spam, unsolicited bulk messaging, harassment, or attempts to misuse our platform or connected APIs are strictly prohibited.</p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-bold text-white">3. AI Limitations</h2>
                <p>AI systems may occasionally make errors or produce inaccurate outputs. Businesses should review critical outputs, prices, and commitments before relying on them.</p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-bold text-white">4. Paid Plans</h2>
                <p>Paid AI Worker plans, Technacy Tutor subscriptions, and custom development engagements are provided as described on our pricing and agreement terms.</p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-bold text-white">5. Suspension for Abuse</h2>
                <p>Technacy AI reserves the right to suspend or terminate access for accounts engaged in abuse, spam, fraud, or violations of these terms.</p>
              </section>
            </div>
          </div>
        </main>
      )}

      {/* ====================================================================
          LEGAL PAGE: DATA DELETION (/data-deletion)
      ==================================================================== */}
      {activePage === 'data-deletion' && (
        <main className="py-16 sm:py-24 bg-black">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="space-y-3 border-b border-[#1A1A1A] pb-6">
              <div className="inline-flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
                <Trash2 className="w-4 h-4" />
                <span>Public Legal Policy</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Data Deletion Request</h1>
              <p className="text-sm text-[#8A8A8A]">Effective Date: 2026 • Technacy AI</p>
            </div>
            <div className="space-y-6 text-sm sm:text-base text-[#8A8A8A] leading-[1.7] rounded-2xl bg-[#111111] border border-[#1A1A1A] p-6 sm:p-8">
              <p className="text-white font-semibold">
                To request permanent deletion of your data associated with Technacy AI:
              </p>
              <ol className="list-decimal list-inside space-y-3">
                <li>
                  Send an email to{' '}
                  <a href={`mailto:${BRAND.email}?subject=Data%20Deletion%20Request`} className="text-[#D4AF37] font-bold">
                    {BRAND.email}
                  </a>
                </li>
                <li>
                  Set the email subject to: <strong className="text-white">Data Deletion Request</strong>
                </li>
                <li>Include the phone number associated with your WhatsApp or Technacy AI account.</li>
              </ol>
              <p>
                We will delete your personal data within <strong className="text-white">30 days</strong>, except records we are legally required to retain. Once completed, we will send confirmation by email reply.
              </p>
            </div>
          </div>
        </main>
      )}

      {/* ====================================================================
          FOOTER (ON EVERY PAGE — INCLUDES PRIVACY, TERMS, DATA DELETION)
      ==================================================================== */}
      <footer className="bg-black border-t border-[#1A1A1A] pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-[#1A1A1A]">
            <div className="space-y-4">
              <TechnacyLogo showMotto={true} size="footer" onClick={() => navigateTo('home')} />
              <p className="text-sm text-[#8A8A8A] leading-[1.7]">
                Official AI automation and education platform serving Nigeria, Africa, and global markets.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-white mb-4">Navigation</h4>
              <ul className="space-y-2.5 text-sm text-[#8A8A8A]">
                <li><button type="button" onClick={() => navigateTo('home')} className="hover:text-[#D4AF37]">Home</button></li>
                <li><button type="button" onClick={() => navigateTo('products')} className="hover:text-[#D4AF37]">Products (10 AI Workers)</button></li>
                <li><button type="button" onClick={() => navigateTo('solutions')} className="hover:text-[#D4AF37]">Solutions</button></li>
                <li><button type="button" onClick={() => navigateTo('technacy-tutor')} className="hover:text-[#D4AF37]">Technacy Tutor</button></li>
                <li><button type="button" onClick={() => navigateTo('pricing')} className="hover:text-[#D4AF37]">Pricing</button></li>
                <li><button type="button" onClick={() => navigateTo('about')} className="hover:text-[#D4AF37]">About Us</button></li>
                <li><button type="button" onClick={() => navigateTo('contact')} className="hover:text-[#D4AF37]">Contact</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-white mb-4">Legal</h4>
              <ul className="space-y-2.5 text-sm text-[#8A8A8A]">
                <li><button type="button" onClick={() => navigateTo('privacy')} className="hover:text-[#D4AF37]">Privacy</button></li>
                <li><button type="button" onClick={() => navigateTo('terms')} className="hover:text-[#D4AF37]">Terms</button></li>
                <li><button type="button" onClick={() => navigateTo('data-deletion')} className="hover:text-[#D4AF37]">Data Deletion</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-white mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-white">
                <li>
                  <a
                    href={getWhatsAppUrl('Hi Technacy AI, I found your website')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D4AF37] inline-flex items-center gap-2 font-semibold"
                  >
                    <MessageSquare className="w-4 h-4 text-[#25D366]" />
                    <span>{BRAND.whatsappNumber}</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${BRAND.email}`} className="hover:text-[#D4AF37] inline-flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#D4AF37]" />
                    <span>{BRAND.email}</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-2 text-[#8A8A8A]">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  <span>{BRAND.location}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8A8A8A]">
            <p>© 2026 Technacy AI. All rights reserved.</p>
            <p className="font-bold text-[#D4AF37]">{BRAND.motto}</p>
            <div className="flex items-center gap-5">
              <button type="button" onClick={() => navigateTo('privacy')} className="hover:text-white">Privacy</button>
              <button type="button" onClick={() => navigateTo('terms')} className="hover:text-white">Terms</button>
              <button type="button" onClick={() => navigateTo('data-deletion')} className="hover:text-white">Data Deletion</button>
            </div>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          FLOATING WHATSAPP BUTTON + AUSTIN QUICK-CHAT DRAWER
      ==================================================================== */}
      <a
        href={getWhatsAppUrl('Hi Technacy AI, I want to chat on WhatsApp')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 left-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.35)] hover:scale-105 transition-transform flex items-center justify-center"
      >
        <MessageSquare className="w-6 h-6 fill-white" />
      </a>

      <div className="fixed bottom-5 right-5 z-40">
        {austinDrawerOpen ? (
          <div className="w-80 sm:w-96 rounded-2xl bg-[#111111] border-2 border-[#D4AF37] shadow-2xl overflow-hidden">
            <div className="bg-black px-4 py-3.5 flex items-center justify-between border-b border-[#1A1A1A]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37] text-black flex items-center justify-center">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-white">Chat with Austin</p>
                  <p className="text-[10px] text-[#D4AF37] font-bold">Front Desk & Onboarding</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAustinDrawerOpen(false)}
                aria-label="Close Austin Drawer"
                className="text-[#8A8A8A] hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 h-56 overflow-y-auto space-y-2.5 bg-black">
              {austinMessages.map((m, i) => (
                <div
                  key={i}
                  className={`text-xs leading-relaxed p-3 rounded-xl ${
                    m.from === 'user'
                      ? 'bg-[#D4AF37] text-black font-semibold ml-8'
                      : 'bg-[#111111] text-white border border-[#1A1A1A] mr-6'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <div className="p-3 bg-[#111111] border-t border-[#1A1A1A] space-y-2">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    handleAustinQuickReply(
                      'How much are AI Workers?',
                      'Paid AI Workers start at ₦9,900/month with Quarterly (10% off) and Annual (2 months free) options. Austin is free for Technacy AI clients.'
                    )
                  }
                  className="text-[11px] font-semibold px-2.5 py-1.5 rounded-full bg-[#1A1A1A] text-white hover:border-[#D4AF37] border border-[#1A1A1A]"
                >
                  Worker Pricing
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleAustinQuickReply(
                      'Technacy Tutor pricing?',
                      'Primary ₦2,000/mo, Secondary ₦3,500/mo, University ₦5,500/mo, and Educator ₦7,500/mo on WhatsApp.'
                    )
                  }
                  className="text-[11px] font-semibold px-2.5 py-1.5 rounded-full bg-[#1A1A1A] text-white hover:border-[#D4AF37] border border-[#1A1A1A]"
                >
                  Technacy Tutor
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAustinDrawerOpen(false);
                    handleBookDemo('Austin — Front Desk & Client Onboarding');
                  }}
                  className="text-[11px] font-bold px-2.5 py-1.5 rounded-full bg-[#D4AF37] text-black"
                >
                  Book Demo
                </button>
              </div>
              <a
                href={getWhatsAppUrl('Hi Austin at Technacy AI, I would like help getting started')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-full bg-black text-[#D4AF37] text-xs font-bold flex items-center justify-center gap-1.5 border border-[#1A1A1A]"
              >
                <span>Continue on WhatsApp</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setAustinDrawerOpen(true)}
            className="min-h-[48px] px-4 py-3 rounded-full bg-[#111111] border-2 border-[#D4AF37] text-white shadow-[0_10px_30px_rgba(212,175,55,0.25)] hover:-translate-y-0.5 transition-all flex items-center gap-2.5"
          >
            <Briefcase className="w-5 h-5 text-[#D4AF37]" />
            <span className="text-xs sm:text-sm font-bold">Chat with Austin</span>
          </button>
        )}
      </div>
    </div>
  );
}