export const SITE = {
  email: 'info@aeroinedutech.in',
  phone: '+91 9176209914',
  tel: '+919176209914',
  whatsapp: 'https://wa.me/919176209914',
  facebook: 'https://www.facebook.com/profile.php?id=61569966600554',
  instagram: 'https://www.instagram.com/aeroin_edutech/',
  linkedin:
    'https://www.linkedin.com/company/aeroin-edutech/?originalSubdomain=in',
  twitter: 'https://x.com/aerodotin',
  youtube: 'https://www.youtube.com/@AeroinEduTech',
  map: 'https://maps.app.goo.gl/gqC77wQVMfURMApt6',
  address: [
    '2nd Floor, Kasturi Towers, Pearl Chambers,',
    '21, Rukmani Nagar, Perumbakkam,',
    'Tamil Nadu 600100',
  ],
};

export const NAV_LINKS: { href: string; label: string; menu?: boolean }[] = [
  { href: '/', label: 'Home' },
  { href: '#', label: 'What We Offer', menu: true },
  { href: '/research-internship', label: 'Research Internship' },
  { href: '/about', label: 'About' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
];

export const OFFER_LINKS = [
  {
    slug: 'skilling-programs',
    href: '/programs',
    title: 'Skilling Programs',
    text: 'Build practical skills in aerospace, space technology, engineering, and emerging technologies.',
    tag: 'Learn',
    cta: 'Explore Programs',
    img: '/assets/off6.webp',
  },
  {
    slug: 'boot-camps',
    href: '/boot-camps',
    title: 'Boot Camps',
    text: 'Intensive hands-on learning experiences designed around practical aerospace and technology projects.',
    tag: 'Experience',
    cta: 'Explore Boot Camps',
    img: '/assets/off7.webp',
  },
  {
    slug: 'ideation-workshops',
    href: '/ideation-workshops',
    title: 'Ideation Workshops',
    text: 'Transform ideas into innovative technical concepts, projects, and solutions.',
    tag: 'Experience',
    cta: 'Explore Workshops',
    img: '/assets/off8.webp',
  },
  {
    slug: 'faculty-development',
    href: '/faculty-development',
    title: 'Faculty Development Programs',
    text: 'Upskill educators with emerging aerospace, space technology, and modern STEM education practices.',
    tag: 'Enable',
    cta: 'Explore FDPs',
    img: '/assets/off9.webp',
  },
  {
    slug: 'value-added-programs',
    href: '/value-added-programs',
    title: 'Value Added Programs',
    text: 'Specialized technical learning programs designed to complement academic education.',
    tag: 'Enable',
    cta: 'Explore Programs',
    img: '/assets/off10.webp',
  },
  {
    slug: 'space-lab',
    href: '/space-lab',
    title: 'Space Lab Setup',
    text: 'Create a practical aerospace and space-technology learning environment for your institution.',
    tag: 'Enable',
    cta: 'Explore Space Labs',
    img: '/assets/off11.webp',
  },
];

export const LEARNING_PATHS = [
  {
    id: 'discovery',
    title: 'Personalised Discovery Session',
    level: 'Beginner',
    duration: '1-on-1 Live Session',
    whatYoullLearn: [
      'Understand your goals and interests',
      'Explore our learning approach and curriculum',
      'Ask questions about programs and pathways',
    ],
    outcome: "You'll leave with a clear learning path tailored to your aspirations.",
    cta: 'Explore Programs',
    icon: 'compass',
    badgeColor: 'primary',
  },
  {
    id: 'mastery',
    title: 'Master Program',
    level: 'Intermediate',
    duration: '15 Days',
    whatYoullLearn: [
      'Build your technical foundation',
      'Understand core concepts in space technology',
      'Complete hands-on exercises and assessments',
    ],
    outcome: "You'll leave with a solid foundation in aerospace fundamentals.",
    cta: 'Enquire Now',
    icon: 'book-open',
    badgeColor: 'default',
  },
  {
    id: 'innovation',
    title: 'Innovative Program',
    level: 'Intermediate',
    duration: '4 Weeks',
    whatYoullLearn: [
      'Apply concepts through design activities',
      'Use engineering simulation tools',
      'Prototype and iterate on your ideas',
    ],
    outcome: "You'll leave with a working prototype and design portfolio.",
    cta: 'Enquire Now',
    icon: 'drafting-compass',
    badgeColor: 'default',
  },
  {
    id: 'advanced',
    title: 'Advanced Program',
    level: 'Advanced',
    duration: '8 Weeks',
    whatYoullLearn: [
      'Work on design, simulation, and research-oriented activities',
      'Develop advanced aerospace systems thinking',
      'Engage in industry-relevant projects',
    ],
    outcome: "You'll leave with advanced skills and a project showcase.",
    cta: 'Enquire Now',
    icon: 'cpu',
    badgeColor: 'default',
  },
  {
    id: 'research',
    title: 'Deep Research Program',
    level: 'Expert',
    duration: '3 Months',
    whatYoullLearn: [
      'Conduct comprehensive research in your domain',
      'Prepare and guide paper publications',
      'Navigate research methodology and citations',
    ],
    outcome: "You'll leave with a research paper and publication pathway.",
    cta: 'Enquire Now',
    icon: 'flask-conical',
    badgeColor: 'premium',
  },
];

export const WHY = [
  { title: 'Practical Learning', text: 'Learn through projects and simulations.' },
  {
    title: 'Industry-Oriented',
    text: 'Curriculum aligned with real aerospace and space technology applications.',
  },
  {
    title: 'Expert-Led',
    text: 'Learn from professionals and technical mentors.',
  },
  {
    title: 'Project-Based',
    text: 'Build practical engineering and technology projects.',
  },
  {
    title: 'Future Skills',
    text: 'AI, robotics, autonomous systems and space technology.',
  },
  {
    title: 'Flexible Programs',
    text: 'Multiple duration options from free demo to 3 months.',
  },
];

export const STATS = [
  { value: 7000, suffix: '+', label: 'Space Tech Learners' },
  { value: 100, suffix: '+', label: 'Space Tech Internships' },
  { value: 15, suffix: '+', label: 'Expert Aerospace Mentors' },
  { value: 75, suffix: '+', label: 'Space Tech Talks Delivered' },
];

export const STEPS = [
  { title: 'Explore', text: 'Browse available programs.' },
  { title: 'Select', text: 'Choose your program and duration.' },
  { title: 'Enroll', text: 'Complete secure enrollment through Razorpay.' },
  {
    title: 'Start Learning',
    text: 'Receive further program instructions through the applicable communication channel.',
  },
];

export const ABOUT_DOMAINS = [
  'Rocket Propulsion',
  'CubeSat Technology',
  'Satellite Systems',
  'Orbital Mechanics',
  'Aerospace Structures',
  'Aerodynamics',
  'Drones & UAVs',
  'Space Robotics',
  'Engineering Design & Simulation',
  'AI & Emerging Technologies',
  'Research & Innovation',
  'Planetary Exploration',
];

// Course-related domains used in the homepage marquee.
export const DOMAINS = ABOUT_DOMAINS;

export const ABOUT_WHY = [
  {
    title: 'Practical Learning',
    text: 'Move beyond textbooks through hands-on technical activities.',
  },
  {
    title: 'Industry-Oriented Knowledge',
    text: 'Learn concepts aligned with real-world aerospace applications.',
  },
  {
    title: 'Expert Mentorship',
    text: 'Learn from professionals and technical mentors.',
  },
  {
    title: 'Research Exposure',
    text: 'Explore research problems and technical innovation.',
  },
  {
    title: 'Project-Based Education',
    text: 'Build and work on practical aerospace projects.',
  },
  {
    title: 'Space-Tech Ecosystem',
    text: 'Become part of a learning environment focused on aerospace and emerging space technologies.',
  },
];

export const AUDIENCE = [
  {
    icon: 'graduation-cap',
    title: 'College Students & Working Professionals',
    text: 'Advance your technical skills with industry-oriented programs in aerospace, space technology, AI, robotics, satellite systems and mission design.',
    href: '/programs?category=professional',
    cta: 'Professional Programs',
  },
  {
    icon: 'school',
    title: 'School Students',
    text: 'Discover space, rockets, satellites, drones, robotics and astronomy through engaging practical learning programs designed for young learners.',
    href: '/programs?category=school',
    cta: 'School Programs',
  },
  {
    icon: 'flask-conical',
    title: 'Research Internship',
    text: '3-month deep research programs with theory, design, simulation, research execution, and research paper publication guidance.',
    href: '/research-internship',
    cta: 'Research Internships',
  },
] as const;

export type EcoItem = { name: string; src: string; dark?: boolean };

const logos = '/assets/logos';

export const ECOSYSTEM: {
  key: string;
  label: string;
  heading: string;
  text: string;
  items: EcoItem[];
}[] = [
  {
    key: 'partners',
    label: 'Partners',
    heading: 'Esteemed Partners & Collaborations',
    text: 'Organizations we proudly collaborate with across the space and technology ecosystem.',
    items: [
      ['ISRO Registered Space Tutor', 'pa1.png'],
      ['Sivamurugan Auto Components', 'pa2.png'],
      ['Cosmobuzz', 'pa3.png', true],
      ['CR', 'pa4.png'],
      ['Rocket Factory India', 'pa5.png', true],
      ['Indian Planetary Space Vault and Research', 'pa6.png'],
      ['MH Cockpit Aviation', 'pa7.png'],
      ['Quest for Success', 'pa8.png'],
      ['BuildUp Global', 'pa9.png'],
      ['Clever Harvey', 'pa10.png'],
    ].map(([name, file, dark]) => ({
      name: name as string,
      src: `${logos}/${file}`,
      dark: Boolean(dark),
    })),
  },
  {
    key: 'mou',
    label: 'MoU Signed',
    heading: 'Institutions We Signed MoUs With',
    text: 'Formal partnerships with leading institutions for collaborative programs and initiatives.',
    items: [
      ['Dr. M.G.R. Educational and Research Institute', 'mou1.png'],
      ['SNS Institutions', 'mou2.jpg'],
      ['Hindusthan College of Engineering and Technology', 'mou3.png'],
      ['Nehru Institute of Information Technology', 'mou4.png'],
      ['SRM Institute of Science and Technology', 'mou5.png'],
      ['Adhiyamaan College of Engineering, Hosur', 'mou6.png'],
      ['IIMT', 'mou7.png'],
    ].map(([name, file]) => ({
      name: name as string,
      src: `${logos}/${file}`,
    })),
  },
  {
    key: 'universities',
    label: 'Universities',
    heading: 'Universities We Worked With',
    text: 'Collaborating with leading universities across India for aerospace and space technology programs.',
    items: [
      ['Cochin University of Science and Technology', 'u1.png'],
      ['SVCE', 'u2.png'],
      ['Vellore Institute of Technology', 'u3.png'],
      ['Lovely Professional University', 'u4.png'],
      ['Chandigarh University', 'u5.png'],
      ['Periyar Maniammai Institute', 'u6.png'],
      ['VELS University', 'u7.png'],
      ['Kumaraguru College of Technology', 'u8.png'],
      ['Karunya University', 'u9.png'],
      ['Hindustan College Chennai', 'u10.png'],
      ['Amrita College', 'u11.png'],
      ['Mahendra College Salem', 'u12.png'],
      ['Rajalakshmi Engineering College', 'u13.png'],
      ['Dhanalakshmi College', 'u14.png'],
      ['PSG', 'u15.png'],
    ].map(([name, file]) => ({
      name: name as string,
      src: `${logos}/${file}`,
    })),
  },
  {
    key: 'schools',
    label: 'Schools',
    heading: 'Schools We Worked With',
    text: 'Inspiring young minds through space technology education at schools across India.',
    items: [
      ['IVL School', 'sc1.png'],
      ['ELA Green School', 'sc2.jpg'],
      ['RISE Pollachi', 'sc3.jpg'],
      ['Karur Vidyalaya School', 'sc4.png'],
    ].map(([name, file]) => ({
      name: name as string,
      src: `${logos}/${file}`,
    })),
  },
];

export const FOOTER_QUICK_LINKS: [string, string][] = [
  ['/', 'Home'],
  ['/programs', 'Programs'],
  ['/boot-camps', 'Boot Camps'],
  ['/ideation-workshops', 'Ideation Workshops'],
  ['/faculty-development', 'Faculty Development'],
  ['/value-added-programs', 'Value Added Programs'],
  ['/space-lab', 'Space Lab Setup'],
  ['/research-internship', 'Research Internship'],
  ['/about', 'About'],
  ['/careers', 'Careers'],
  ['/contact', 'Contact'],
];

export const LEGAL_LINKS: [string, string][] = [
  ['/terms', 'Terms & Conditions'],
  ['/privacy', 'Privacy Policy'],
  ['/refund', 'Refund Policy'],
];

/* ------------------------------------------------------------------ */
/* About page data                                                     */
/* ------------------------------------------------------------------ */

export const MISSION_LIST = [
  'Make aerospace and space technology education accessible.',
  'Provide practical and project-based learning experiences.',
  'Connect learners with industry-oriented knowledge.',
  'Encourage innovation and technical problem-solving.',
  'Develop research capabilities among students.',
  'Introduce learners to emerging space technologies.',
  'Create opportunities for internships and technical projects.',
  'Support institutions in building stronger aerospace and STEM ecosystems.',
  'Prepare students for future opportunities in the space industry.',
  'Promote collaboration between students, educators, and industry professionals.',
];

export const WHAT_WE_DO = [
  {
    title: 'Space Technology Education',
    text: 'Provide structured learning opportunities in aerospace and space technology.',
  },
  {
    title: 'Practical Project-Based Learning',
    text: 'Enable students to work on hands-on technical projects and engineering applications.',
  },
  {
    title: 'Research & Innovation',
    text: 'Provide opportunities for learners to explore research problems and develop technical solutions.',
  },
  {
    title: 'Technical Training',
    text: 'Conduct expert-led technical sessions, workshops, boot camps, and specialized programs.',
  },
  {
    title: 'Internships',
    text: 'Provide practical exposure through space-tech internships and research-oriented learning.',
  },
  {
    title: 'Institutional Programs',
    text: 'Work with schools, colleges, universities, and institutions to deliver customized aerospace and STEM learning programs.',
  },
];

export const LEARNING_STAGES = [
  {
    title: 'Learn',
    text: 'Build strong theoretical foundations in aerospace and space technology.',
  },
  {
    title: 'Build',
    text: 'Apply knowledge through practical activities, engineering design, simulations, and projects.',
  },
  {
    title: 'Research',
    text: 'Explore real-world technical problems through research-oriented learning and expert guidance.',
  },
  {
    title: 'Innovate',
    text: 'Transform knowledge and research into innovative solutions and future-ready technologies.',
  },
];

export const GALLERY = [
  ['Aeroin Team', 'g1'],
  ['Aeromodelling Bootcamp For School Students', 'g7'],
  ['Bootcamp For School Students', 'g9'],
  ['CSR Activity for Schools', 'g10'],
  ['Expo & Stall - Ulagam Ungal Kayyil', 'g11'],
  ['Guest Lecture For School Students', 'g12'],
  ['Guest Lecture', 'g13'],
  ['Guest Speaker - HR NEXUS 2026', 'g14'],
  ['Guest Speaker at FounderX', 'g15'],
  ['Guest Speaker for College Event', 'g16'],
  ['Hands-on Training for School Students', 'g4'],
  ['Ideation Workshop', 'g5'],
  ['MoU Signed with MH Cockpit', 'g17'],
  ['MoU Signed with SNS Institutions', 'g18'],
  ['Offline Internship Completion', 'g8'],
  ['Rocketry Workshop', 'g2'],
  [
    'SPACE 5.0 - National Seminar Organizer in Association with Dr. M.G.R University',
    'g19',
  ],
  ['Space Club Inauguration - Chandigarh University', 'g3'],
  ['Technical Workshop - Vels University', 'g6'],
  ['Technical Workshop for College Students', 'g20'],
].map(([title, file]) => ({
  title: title as string,
  src: `/assets/gallery/${file}.webp`,
}));

export const LEARNING_OPPORTUNITIES = [
  {
    title: 'Skilling Programs',
    text: 'Structured aerospace and space-technology learning programs for students, graduates, and professionals.',
    href: '/programs',
  },
  {
    title: 'Boot Camps',
    text: 'Intensive practical and project-oriented learning experiences.',
    href: '/boot-camps',
  },
  {
    title: 'Ideation Workshops',
    text: 'Innovation-focused workshops designed to convert ideas into technical concepts and projects.',
    href: '/ideation-workshops',
  },
  {
    title: 'Faculty Development Programs',
    text: 'Specialized training for educators and faculty members.',
    href: '/faculty-development',
  },
  {
    title: 'Value Added Programs',
    text: 'Additional technical learning opportunities designed to complement academic education.',
    href: '/value-added-programs',
  },
  {
    title: 'Research Internship',
    text: 'Advanced research-oriented learning involving theory, design, simulation, research, and research-paper development.',
    href: '/research-internship',
  },
];

export const KEYWORDS = [
  'Industry-oriented technical programs',
  'Hands-on workshops',
  'Faculty development',
  'Student projects',
  'Research internships',
  'Technical talks',
  'Innovation programs',
  'Aerospace project development',
  'Institutional collaborations',
  'Space technology awareness',
];

export const JOURNEY = [
  'Curiosity',
  'Knowledge',
  'Skills',
  'Projects',
  'Research',
  'Innovation',
];

export const RESEARCH_CONTENT = {  structure: [
    [
      'Theory',
      'Build advanced conceptual understanding of the selected technical domain.',
    ],
    [
      'Design',
      'Apply engineering principles to develop and evaluate technical designs.',
    ],
    [
      'Simulation',
      'Use appropriate engineering/software tools to model, simulate, analyze, and validate the work.',
    ],
    [
      'Research',
      'Identify a research problem, conduct literature review, formulate methodology, perform technical analysis, and develop research findings.',
    ],
    [
      'Research Paper',
      'Prepare a research manuscript based on the completed work.',
    ],
    [
      'Paper Publication',
      'Guidance for research paper preparation and publication submission through an appropriate academic or research publication route.',
    ],
  ],
  note: 'Note: Guidance for research paper preparation and publication submission is provided. Publication acceptance is not guaranteed and depends on the review process of the target journal or conference.',
  includes: [
    'Theory',
    'Design',
    'Simulation',
    'Research',
    'Research Paper Development',
    'Publication Guidance',
  ],
  who: [
    'Undergraduate students',
    'Postgraduate students',
    'Engineering students',
    'Aerospace enthusiasts',
    'Final-year project students',
    'Students interested in research',
    'Students planning higher studies',
    'Students interested in aerospace/space-tech careers',
    'Students interested in developing research papers',
  ],
  background: [
    'Aerospace / Aeronautical',
    'Mechanical',
    'Electrical / Electronics',
    'Robotics / Mechatronics',
    'Computer Science',
    'Physics',
    'Mathematics',
    'Related Technical Fields',
  ],
  gains: [
    [
      'Advanced Technical Knowledge',
      'Develop deeper knowledge in the selected aerospace or space-technology domain.',
    ],
    [
      'Engineering Design Experience',
      'Work on technical design and engineering problem-solving.',
    ],
    [
      'Simulation Experience',
      'Apply relevant engineering and simulation tools to analyze technical systems.',
    ],
    [
      'Research Experience',
      'Learn how to identify problems, review literature, develop methodology, and conduct technical research.',
    ],
    [
      'Research Paper Development',
      'Learn how to structure technical findings into a professional research manuscript.',
    ],
    [
      'Research Portfolio',
      'Build a stronger technical and research profile for higher education, internships, and future career opportunities.',
    ],
  ],
} as const;

export const UNIVERSITIES = [
  ['Cochin University of Science and Technology', 'u1.png'],
  ['Hindusthan College of Engineering and Technology', 'mou3.png'],
  ['Chandigarh University', 'u5.png'],
  ['Dr M.G.R. Educational and Research Institute', 'mou1.png'],
  ['Lovely Professional University', 'u4.png'],
  ['Vellore Institute of Technology', 'u3.png'],
  ['Kumaraguru College of Technology', 'u8.png'],
  ['Nehru Group of Institutions', 'mou4.png'],
].map(([name, file]) => ({
  name: name as string,
  src: `/assets/logos/${file}`,
}));

/* ------------------------------------------------------------------ */
/* Careers page data                                                   */
/* ------------------------------------------------------------------ */

export const CAREERS_CONTENT = {
  intro:
    'Some of us teach. Some build partnerships, spark conversations, or keep every program running smoothly. Together, we help curiosity take flight. Find your place in training, projects, marketing, business development, telecalling, sales, or operations and put your strengths to work at Aeroin EduTech.',
  jobs: [
    {
      short: 'Technical Trainer',
      title: 'Technical Trainer – Aerospace & STEM Education',
      about:
        'We are looking for passionate Technical Trainers who can deliver engaging technical training programs for school students, college students, and working professionals. The role involves conducting aerospace, space technology, engineering, robotics, UAV, satellite, and STEM-based training programs, workshops, and practical learning sessions.',
      resp: [
        'Conduct technical training sessions.',
        'Deliver practical workshops and hands-on activities.',
        'Explain complex technical concepts in a simple and engaging manner.',
        'Guide students during technical and engineering projects.',
        'Conduct workshops, seminars, bootcamps, and institutional programs.',
        'Prepare training materials, presentations, and practical activities.',
        'Mentor students in aerospace and STEM projects.',
        "Support Aeroin EduTech's academic and technical programs.",
      ],
      bg: [
        'Aerospace / Aeronautical Engineering',
        'Mechanical Engineering',
        'Electronics / Electrical Engineering',
        'Robotics / Mechatronics',
        'Space Technology',
        'Physics',
        'Other relevant technical fields',
      ],
    },
    {
      short: 'Tutor',
      title: 'Tutor – Aerospace & STEM Education',
      about:
        'Aeroin EduTech is looking for enthusiastic Tutors and Mentors who can guide students through aerospace, space technology, STEM, engineering, and project-based learning programs. The role focuses on helping students understand technical concepts, complete projects, solve problems, and develop their technical knowledge.',
      resp: [
        'Conduct online and offline tutoring sessions.',
        'Mentor students throughout their learning journey.',
        'Explain technical concepts clearly.',
        'Assist students with assignments and projects.',
        'Conduct doubt-clearing sessions.',
        'Monitor student learning progress.',
        'Provide technical guidance and feedback.',
        'Support workshops and educational programs.',
        'Encourage students to explore aerospace and STEM careers.',
      ],
      bg: [
        'Aerospace / Aeronautical Engineering',
        'Mechanical Engineering',
        'Electrical / Electronics Engineering',
        'Robotics / Mechatronics',
        'Physics',
        'Mathematics',
        'Computer Science',
        'Other relevant technical or STEM backgrounds',
      ],
    },
    {
      short: 'Project Associate',
      title: 'Project Associate – Aerospace & EduTech Projects',
      about:
        'We are looking for a motivated Project Associate to support the planning, coordination, and execution of aerospace education programs, technical projects, student projects, workshops, and institutional activities. This position is suitable for candidates who enjoy working across technical development, project execution, documentation, coordination, and problem-solving.',
      resp: [
        'Support aerospace and STEM project execution.',
        'Coordinate student technical projects.',
        'Assist in workshops and technical programs.',
        'Support aerospace, robotics, UAV, satellite, and engineering projects.',
        'Prepare project documentation and reports.',
        'Coordinate with trainers, tutors, students, and institutions.',
        'Track project activities and deliverables.',
        'Assist with technical research and project development.',
        'Support prototype development, testing, and demonstrations.',
        'Contribute to the development of new educational and technical programs.',
      ],
      bg: [
        'Aerospace / Aeronautical Engineering',
        'Mechanical Engineering',
        'Electrical / Electronics Engineering',
        'Robotics / Mechatronics',
        'Space Technology',
        'Computer Science',
        'Other engineering or technical fields',
      ],
    },
    {
      short: "Digital Marketing Executive",
      title: "Digital Marketing Executive",
      about: "Help grow Aeroin EduTech’s online presence and connect students and institutions with our aerospace and STEM education programs.",
      resp: [
        "Plan and manage social media content and digital campaigns.",
        "Support search engine optimization, email marketing, and online promotions.",
        "Create engaging content for programs, workshops, and events.",
        "Track campaign performance and enquiries to improve results.",
      ],
      bg: [
        "Background in marketing, communications, or a related field.",
        "Familiarity with social media platforms, SEO, and digital analytics.",
        "Strong writing, creativity, and communication skills.",
      ],
    },
    {
      short: "Business Development Executive",
      title: "Business Development Executive",
      about: "Build relationships with schools, colleges, and partner organizations to expand participation in Aeroin EduTech’s educational programs.",
      resp: [
        "Identify and reach out to prospective institutional partners and customers.",
        "Present programs, workshops, and partnership opportunities.",
        "Prepare proposals and follow up on enquiries.",
        "Coordinate with internal teams and maintain accurate lead records.",
      ],
      bg: [
        "Background in business, marketing, management, or a related field.",
        "Strong presentation, negotiation, and relationship-building skills.",
        "Interest in education partnerships and business development.",
      ],
    },
    {
      short: "Telecaller Executive",
      title: "Telecaller Executive",
      about: "Connect with prospective students, parents, and institutions by phone, explain our programs, and support them through the enquiry process.",
      resp: [
        "Handle incoming enquiries and make outbound calls to prospective learners.",
        "Explain program details and answer questions clearly.",
        "Follow up on enquiries and coordinate with the admissions and sales teams.",
        "Maintain accurate call records and follow-up schedules.",
      ],
      bg: [
        "Clear verbal communication and active listening skills.",
        "A patient, helpful approach to handling customer enquiries.",
        "Basic computer skills and familiarity with spreadsheets or CRM tools.",
      ],
    },
    {
      short: "Sales and Operations Executive",
      title: "Sales and Operations Executive",
      about: "Support program enrolments and day-to-day coordination to help deliver a smooth experience for Aeroin EduTech’s learners and institutional partners.",
      resp: [
        "Follow up with prospective customers and support program enrolments.",
        "Coordinate schedules, registrations, and program logistics.",
        "Work with trainers and internal teams to support program delivery.",
        "Maintain sales and operational records and resolve routine customer queries.",
      ],
      bg: [
        "Background in business, commerce, management, or a related field.",
        "Strong organizational, communication, and customer service skills.",
        "Familiarity with spreadsheets, record keeping, and team coordination.",
      ],
    },
  ],
  steps: [
    'Updated CV / Resume',
    'Position you are applying for',
    'Short introduction about yourself',
    'Relevant project / internship / work experience',
  ],
} as const;

export const ENQUIRY_TYPES = [
  'Program Enrollment',
  'Free Demo Session',
  'Research Internship',
  'Institutional Partnership',
  'Space Lab Setup',
  'Other',
];


export const TESTIMONIALS = Array.from({ length: 10 }, () => ({
  name: 'Student Name',
  text: 'Testimonial coming soon',
}));
