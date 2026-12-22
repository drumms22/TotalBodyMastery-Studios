export const site = {
  name: 'TBM Studios',
  wordmark: 'TBM Studios',
  tagline: 'A Total Body Mastery Brand',
  partnerCta: 'Express Interest',
  interestCta: 'Express Interest',
  markSrc: '/mark.png',
  logoSrc: '/logo.png',
}

export const navigation = [
  { label: 'Concept', href: '#concept' },
  { label: "Who It's For", href: '#who' },
  { label: 'How It Works', href: '#how' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const hero = {
  eyebrow: 'TBM Studios',
  kickerLines: ['Private studio access', 'for fitness & wellness professionals'],
  titleStacks: [
    ['Your', 'Clients.'],
    ['Your', 'Business.'],
  ],
  titleAccent: 'Your Space.',
  streakSrc: '/blue_horiz_streak.png',
  body: 'A professional fitness and wellness studio designed for independent professionals. Flexible hourly reservations without the overhead of owning your own facility.',
  secondaryCta: 'Explore the Model',
  secondaryHref: '#concept',
  faqCta: 'Explore FAQ',
  faqHref: '#faq',
  points: [
    { title: 'Flexible Reservations', icon: 'calendar' },
    { title: 'No Contracts', icon: 'handshake' },
    { title: 'You Keep Your Clients', icon: 'briefcase' },
    { title: 'Pay for What You Use', icon: 'wallet' },
  ],
}

export const concept = {
  id: 'concept',
  title: 'The TBM Studios Concept',
  heading: [{ text: 'The ' }, { text: 'TBM Studios', accent: true }, { text: ' Concept' }],
  body: 'TBM Studios provides independent fitness and wellness professionals with a dedicated, professional space to train clients, run sessions and grow their business — without the financial burden or long-term commitment of a traditional facility.',
  cards: [
    { title: 'Train Clients', lines: ['Train', 'Clients'], icon: 'dumbbell' },
    { title: 'Offer Wellness Services', lines: ['Offer', 'Wellness', 'Services'], icon: 'flower' },
    { title: 'Grow Your Business', lines: ['Grow Your', 'Business'], icon: 'trending' },
    { title: 'Maintain Your Independence', lines: ['Maintain', 'Your', 'Independence'], icon: 'shield' },
  ],
  experience: {
    title: 'The Studio Partner ',
    titleAccent: 'Experience',
    subtitle: 'Your Business. Your Schedule. Your Space.',
    steps: [
      {
        icon: 'userPlus',
        title: 'Become a Studio Partner',
        body: 'Create your account and complete our professional approval process.',
      },
      {
        icon: 'folder',
        title: 'Purchase Studio Credits',
        body: 'Choose a credit package that fits your business needs.',
      },
      {
        icon: 'calendar',
        title: 'Reserve Your Studio Time',
        body: 'Select your preferred dates, times and reservation type.',
      },
      {
        icon: 'key',
        title: 'Access the Studio',
        body: 'Enter during your scheduled reservation using your personal access code.',
      },
      {
        icon: 'dumbbell',
        title: 'Conduct Your Session',
        body: 'Welcome your clients, use our equipment and bring any specialized items you need.',
      },
      {
        icon: 'clock',
        title: 'Wrap Up & Reset',
        body: 'Enjoy a complimentary 15-minute cleanup window after your reservation.',
      },
      {
        icon: 'refresh',
        title: 'Reserve Again, Anytime',
        body: 'Schedule your next session whenever your business needs it. No monthly minimums or long-term commitments.',
        wide: true,
      },
    ],
    closingLead: 'Your Clients. Your Business. ',
    closingAccent: 'Your Space.',
    note: 'Planned Studio Partner experience',
  },
}

export const audience = {
  id: 'who',
  title: "Who It's For",
  heading: [{ text: "Who It's " }, { text: 'For', accent: true }],
  body: 'Designed for independent professionals who need a high-quality space on their terms.',
  groups: [
    { title: 'Personal Trainers', icon: 'user' },
    { title: 'Health & Wellness Coaches', icon: 'heart' },
    { title: 'Rehab & Movement Pros', icon: 'activity' },
    { title: 'Specialty Practitioners', icon: 'flower' },
  ],
  detail: {
    titleLead: 'Who ',
    titleAccent: 'TBM Studios',
    titleEnd: ' Is For',
    intro:
      'TBM Studios is designed for independent professionals across fitness, health, wellness, and movement who are looking for a professional space to serve their clients.',
    groups: [
      {
        title: 'Personal Trainers',
        icon: 'user',
        roles: [
          'Certified Personal Trainers',
          'Strength & Conditioning Coaches',
          'Physique & Bodybuilding Coaches',
          'Sports Performance Coaches',
          'Functional Fitness Trainers',
        ],
      },
      {
        title: 'Health & Wellness Coaches',
        icon: 'heart',
        roles: [
          'Certified Nutrition Coaches',
          'Health Coaches',
          'Wellness Coaches',
          'Weight Management Coaches',
          'Lifestyle Coaches',
        ],
      },
      {
        title: 'Rehab & Movement Professionals',
        icon: 'activity',
        roles: [
          'Physical Therapists',
          'Athletic Trainers',
          'Corrective Exercise Specialists',
          'Mobility Coaches',
          'Exercise Physiologists',
          'Stretch & Flexibility Specialists',
        ],
      },
      {
        title: 'Specialty Practitioners',
        icon: 'flower',
        roles: [
          'Massage Therapists',
          'Yoga Instructors',
          'Pilates Instructors',
          'Senior Fitness Specialists',
          'Pre & Postnatal Fitness Specialists',
          'Adaptive Fitness Specialists',
        ],
      },
    ],
    footnoteTitle: "Don't see your profession listed?",
    footnote:
      "We're interested in hearing from independent professionals across the health, fitness, and wellness industries. We'd love to learn more about what you do and what you need from a professional space.",
  },
}

export const howItWorks = {
  id: 'how',
  title: 'How It Works',
  heading: [{ text: 'How It ' }, { text: 'Works', accent: true }],
  steps: [
    {
      title: 'Create an Account',
      body: 'Join as a Studio Partner (at launch).',
    },
    {
      title: 'Purchase Credits',
      body: 'Flexible credit packages with built-in savings.',
    },
    {
      title: 'Reserve Your Space',
      body: 'Book shared or exclusive studio time as needed.',
    },
  ],
}

export const pricing = {
  id: 'pricing',
  title: 'Reservation Options & Pricing',
  heading: [{ text: 'Reservation ' }, { text: 'Options & Pricing', accent: true }],
  packagesTitle: 'Credit Packages',
  reservations: [
    {
      title: 'Shared Reservation',
      body: 'Professional studio access alongside other Studio Partners.',
      price: '$20 – $25',
      unit: '/ hour',
      icon: 'users',
    },
    {
      title: 'Exclusive Reservation',
      body: 'Reserve the entire studio for your session.',
      price: '$40 – $50',
      unit: '/ hour',
      icon: 'lock',
    },
  ],
  packages: [
    { label: '1 Credit', price: '$25', detail: '$25 per credit' },
    { label: '5 Credits', price: '$112.50', detail: '$22.50 per credit' },
    { label: '10 Credits', price: '$200', detail: '$20 per credit', badge: 'Best Value' },
  ],
  disclaimer: 'These are intended prices and are subject to change based on location.',
}

export const launch = {
  targetLabel: 'Target Launch',
  targetValue: 'Spring 2027',
  targetBody: 'Now collecting interest to determine final location and studio build-out.',
  locationLabel: 'Location Area',
  locationValue: 'Monroe County, MI Region',
  locationBody: 'Including Monroe, Temperance, Lambertville and surrounding areas.',
}

export const finalCta = {
  title: 'Help Shape TBM Studios',
  body: 'Be among the first to receive updates, location details and launch information. Help us bring TBM Studios to the community.',
  note: 'No payment. No commitment.',
}

export const faq = {
  id: 'faq',
  title: 'FAQ',
  topicsLabel: 'Browse by Topic',
  topics: [
    { id: 'partnership', label: 'Studio Partnership', icon: 'handshake' },
    { id: 'reservations', label: 'Reservations & Pricing', icon: 'card' },
    { id: 'space', label: 'Space & Equipment', icon: 'dumbbell' },
    { id: 'services', label: 'Services & Clients', icon: 'users' },
  ],
  items: [
    {
      topic: 'partnership',
      question: 'Who can become a Studio Partner?',
      answer:
        'TBM Studios is designed for independent fitness and wellness professionals, including personal trainers, physical therapists, yoga instructors, Pilates instructors, nutrition coaches and other qualified professionals.',
    },
    {
      topic: 'services',
      question: 'Do I set my own rates?',
      answer:
        'Yes. You have complete control over your services, pricing and client relationships. TBM Studios does not take a percentage of your client revenue.',
    },
    {
      topic: 'partnership',
      question: 'Do I need to have an established business?',
      answer:
        'No. Whether you are an established professional or just beginning to build your clientele, TBM Studios is designed to support your business at every stage.',
    },
    {
      topic: 'reservations',
      question: 'What is the difference between shared and exclusive access?',
      answer:
        'Shared access allows up to two Studio Partners to conduct individual sessions simultaneously. Exclusive access reserves the entire studio for you and your clients.',
    },
    {
      topic: 'services',
      question: 'Can I conduct group sessions or fitness classes?',
      answer:
        'Yes. Exclusive reservations are designed to accommodate group sessions, fitness classes, workshops and other professional activities, subject to facility capacity. There is no additional per-participant rental fee.',
    },
    {
      topic: 'space',
      question: 'Do I need to bring my own equipment?',
      answer:
        'TBM Studios plans to provide strength, cardiovascular, mobility and functional training equipment. Studio Partners may also bring specialized equipment needed for their services.',
    },
    {
      topic: 'space',
      question: 'Will there be private consultation space?',
      answer:
        'Yes. TBM Studios plans to offer private, multipurpose rooms where Studio Partners can meet with clients, conduct assessments, provide nutrition consultations, perform assisted stretching, and deliver other professional services in a private setting.',
    },
    {
      topic: 'reservations',
      question: 'Do I need a membership or monthly subscription?',
      answer:
        'No. Studio Partners purchase credits and reserve space as needed. There are no monthly rental minimums, recurring membership fees or automatic credit purchases.',
    },
    {
      topic: 'reservations',
      question: 'Do I have to schedule all my sessions when purchasing credits?',
      answer:
        'No. Purchased credits are added to your account and can be used to schedule future reservations as needed.',
    },
    {
      topic: 'space',
      question: 'How will I access the studio?',
      answer:
        'Each approved Studio Partner will receive an individually assigned access code. Our planned access-control system will allow professionals to enter the facility during their scheduled reservation windows.',
    },
    {
      topic: 'space',
      question: 'What are the planned operating hours?',
      answer:
        'TBM Studios plans to offer reservations seven days a week, from 6 AM to 10 PM, providing flexibility around your schedule and the needs of your clients.',
    },
    {
      topic: 'reservations',
      question: 'What if I need to cancel a reservation?',
      answer:
        'Under our proposed cancellation policy, reservations canceled at least 24 hours in advance will have their credits returned to their account.',
    },
    {
      topic: 'partnership',
      question: 'Are certifications or professional credentials required?',
      answer:
        'Studio Partners will complete an approval process that includes verification of applicable professional credentials and insurance before accessing the facility.',
    },
    {
      topic: 'services',
      question: 'Will TBM Studios provide clients?',
      answer:
        'Studio Partners operate independently and manage their own clientele. TBM Studios plans to offer professional profiles to help prospective clients discover participating professionals.',
    },
    {
      topic: 'partnership',
      question: 'What happens after I submit the interest form?',
      answer:
        "We will contact interested professionals as development progresses. Your feedback will help shape the studio's location, equipment and services. Submitting the form does not require payment or any commitment.",
    },
  ],
  equipmentLink: {
    lead: 'View Planned',
    accent: 'Equipment',
  },
  contact: {
    lead: 'Have additional questions?',
    body: "We'd love to hear from you. Contact us at",
    email: 'contact@totalbodymastery.fit',
  },
  disclaimer:
    'All information presented on this website reflects the current vision and proposed plans for TBM Studios. Features, amenities, equipment, services, and other details are preliminary and subject to change at any time without notice.',
  equipment: {
    title: 'Planned Studio Equipment',
    intro:
      'TBM Studios is designed to provide foundational equipment and resources that support a variety of fitness, health, wellness, and movement professionals.',
    groups: [
      {
        title: 'Strength Training',
        icon: 'dumbbell',
        items: [
          'Dual adjustable pulley functional trainer',
          'Squat rack with pull-up bar',
          'Dedicated bench press station',
          'Dumbbells and storage rack',
          'Adjustable benches',
          'Olympic barbells',
          'Weight plates and collars',
          'Cable attachments',
        ],
      },
      {
        title: 'Cardiovascular Training',
        icon: 'heart',
        items: ['Treadmill', 'Stationary bike'],
      },
      {
        title: 'Mobility & Functional Training',
        icon: 'activity',
        items: ['Resistance bands', 'Mini-loop bands', 'Exercise mats', 'Foam rollers'],
      },
      {
        title: 'Consultation & Treatment',
        icon: 'clipboard',
        items: ['Movable desks', 'Chairs', 'Foldable treatment table'],
      },
      {
        title: 'Basic Assessment',
        icon: 'ruler',
        items: [
          'Digital body-weight scale',
          'Height measurement station',
          'Body measurement tape',
        ],
      },
    ],
  },
}

export const interestForm = {
  title: 'Become a Studio Partner',
  intro:
    'Be among the first to receive launch updates, location details and early access. Help us shape TBM Studios for professionals like you.',
  reassurance: 'No payment. No commitment.',
  submitLabel: 'Submit My Interest',
  submittingLabel: 'Submitting…',
  submitError:
    'We couldn’t send your interest just now. Your answers are still here. Please try again.',
  turnstileRequired: 'Please complete the security check before submitting.',
  turnstileExpired: 'The security check expired. Please complete it again.',
  turnstileError: 'The security check could not be completed. Please try again.',
  thanksTitle: 'Thank You for Your Interest!',
  thanksBody: [
    'You’re one step closer to becoming a TBM Studio Partner. Your feedback will help us shape a professional fitness and wellness space designed around the needs of independent professionals like you.',
    'We look forward to connecting with you as TBM Studios moves toward its Spring 2027 launch.',
  ],
  thanksCta: 'Return to Website',
  duplicateTitle: 'Interest Already Received',
  duplicateBody:
    'We’ve already received an interest submission associated with this email address.',
  duplicateContact:
    'If you would like to update your information or have any additional questions, please contact us at',
  duplicateThanks: 'Thank you for your interest in TBM Studios!',
  steps: [
    {
      id: 'about',
      label: 'About You',
      heading: 'Tell Us About Yourself',
      lede: "Let's start with a few basics.",
      icon: 'user',
    },
    {
      id: 'business',
      label: 'Your Business',
      heading: 'Tell Us About Your Business',
      lede: 'Help us understand where you are in your professional journey.',
      icon: 'briefcase',
    },
    {
      id: 'schedule',
      label: 'Your Schedule',
      heading: 'Studio Time That Works for You',
      lede: 'Help us understand when and how often you would use TBM Studios.',
      icon: 'calendar',
    },
    {
      id: 'studio',
      label: 'Your Studio',
      heading: 'Help Us Shape Your Studio',
      lede: 'Tell us what you need in a professional space to support your business.',
      icon: 'dumbbell',
    },
  ],
  professions: [
    'Personal Trainer',
    'Physical Therapist',
    'Corrective Exercise Specialist',
    'Strength & Conditioning Coach',
    'Mobility & Movement Specialist',
    'Yoga Instructor',
    'Pilates Instructor',
    'Sports Performance Coach',
    'Assisted Stretching Professional',
    'Online Fitness Coach',
    'Nutrition Coach',
    'Group Fitness Instructor',
    'Other',
  ],
  businessStatuses: [
    'Established business with active clients',
    'Currently building my clientele',
    'Preparing to start my own business',
    'Currently employed and exploring independent opportunities',
    'Exploring my options',
  ],
  sessionTypes: [
    'One-on-one sessions',
    'Couples / partner sessions',
    'Small group sessions',
    'Group classes',
    'Private consultations',
    'Workshops / seminars',
    'Other',
  ],
  weeklyHours: [
    '1–2 hours',
    '3–5 hours',
    '6–10 hours',
    '11–15 hours',
    '16–20 hours',
    '21+ hours',
    'Not sure yet',
  ],
  reservationOptions: [
    'Shared — $20–$25/hour',
    'Exclusive — $40–$50/hour',
    'Both, depending on my sessions',
    'Not sure yet',
  ],
  accessTimes: [
    'Early morning (6–9 AM)',
    'Morning (9 AM–12 PM)',
    'Afternoon (12–4 PM)',
    'Evening (4–10 PM)',
    'Weekends',
    'Flexible schedule',
  ],
  locations: [
    'Monroe',
    'Temperance',
    'Lambertville',
    'Surrounding areas',
    'Flexible within Monroe County',
  ],
  equipment: [
    'Strength training equipment',
    'Cable machines',
    'Free weights',
    'Cardiovascular equipment',
    'Open exercise space',
    'Mobility / rehabilitation equipment',
    'Yoga / Pilates equipment',
    'Private consultation space',
    'Treatment / stretching table',
    'Other',
  ],
  startTiming: [
    'As soon as the studio opens',
    'Within 1–3 months of opening',
    'Within 3–6 months of opening',
    'Still exploring my options',
  ],
  questions: {
    businessStatus: 'Which best describes your current business status?',
    sessionTypes: 'What types of sessions do you offer or plan to offer?',
    weeklyHours:
      'Based on our proposed pricing, how many hours per week would you anticipate reserving?',
    reservationInterest: 'Which reservation option interests you?',
    accessTimes: 'When would you typically need studio access?',
    location: 'Which location would work best for your business?',
    equipment: 'What equipment or amenities would you need?',
    startTiming: 'When would you anticipate beginning to use TBM Studios?',
    notes: "Is there anything else you'd like us to know?",
    professionOther: 'Your profession',
    sessionTypesOther: 'Other session type',
    equipmentOther: 'Other equipment or amenity',
  },
  updatesLabel:
    "I'd like to receive updates regarding TBM Studios, location announcements and launch information.",
  disclaimer:
    'Your information will be used solely to help us better understand the needs and interests of fitness professionals. We will never sell your personal information, and submitting this form does not require any commitment.',
}
