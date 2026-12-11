export type OfferingGalleryItem = {
  title: string;
  desc?: string;
  src: string;
};

export type OfferingItem = {
  name: string;
  text: string;
  meta?: string[];
  points: string[];
};

export type OfferingData = {
  slug: string;
  eyebrow: string;
  lines: string[];
  sub?: string;
  intro: string;
  about?: { title: string; text: string };
  featuresTitle?: string;
  features?: [string, string][];
  chipsTitle?: string;
  chips?: string[];
  audienceTitle?: string;
  audience?: string[];
  listTitle?: string;
  listLabel?: string;
  message: (name: string) => string;
  items?: OfferingItem[];
  gallery?: {
    eyebrow: string;
    title: string;
    text: string;
    items: OfferingGalleryItem[];
  };
  cta: {
    title: string;
    text: string;
    message: string;
    subject: string;
    img: string;
    body?: string;
  };
};

function gallery(prefix: string, items: [string, string?][]): OfferingGalleryItem[] {
  return items.map(([title, desc], index) => ({
    title,
    desc,
    src: `/assets/gallery/${prefix}${index + 1}.webp`,
  }));
}

const bootCampMessage = (name: string) =>
  `Hello Aeroin EduTech, I am interested in the ${name}. I would like to know more about the schedule, fees, and registration process.`;

const workshopMessage = (name: string) =>
  `Hello Aeroin EduTech, I am interested in the Ideation Workshop: ${name}. I would like to know more about the schedule, fees, and registration process.`;

const valueAddedMessage = (name: string) =>
  `Hello Aeroin EduTech, I am interested in the Value Added Program: ${name}. I would like to know more about the schedule, fees, and registration process.`;

const spaceLabMessage = (name: string) =>
  `Hello Aeroin EduTech Team, I am interested in the ${name} for our institution. I would like to know more about the available packages, equipment, customization options, training, and pricing.`;

export const BOOT_CAMPS: OfferingData = {
  slug: 'boot-camps',
  eyebrow: 'Boot Camps',
  lines: ['Aerospace & Space', 'Technology', 'Boot Camps'],
  intro:
    'Intensive, hands-on learning experiences designed to help students and participants explore aerospace engineering, space technology, robotics, UAVs, satellites, rockets, and other emerging technologies through practical activities and project-based learning.',
  about: {
    title: 'What Are Our Boot Camps?',
    text: 'Aeroin EduTech Boot Camps are short, intensive, practical learning experiences that immerse participants in aerospace and space technology through hands-on activities, technical demonstrations, and project-based learning. Designed to be engaging and outcome-oriented, our boot camps help participants quickly gain practical exposure to key aerospace and technology domains.',
  },
  featuresTitle: 'Key Features',
  features: [
    ['Hands-on Learning', 'Practical activities and real-world projects.'],
    ['Technical Demonstrations', 'Live demonstrations of aerospace systems and technologies.'],
    ['Team-Based Activities', 'Collaborative learning through group projects and challenges.'],
    ['Practical Projects', 'Build real technical projects during the boot camp.'],
    ['Industry-Oriented Exposure', 'Learn with industry-relevant tools and methodologies.'],
    ['Expert-Led Sessions', 'Sessions conducted by aerospace and technology professionals.'],
    ['Problem-Solving Activities', 'Develop analytical thinking through technical challenges.'],
    ['Technical Skills Development', 'Build proficiency in relevant tools, technologies, and engineering workflows through guided hands-on practice.'],
    ['Career & Industry Readiness', 'Develop technical communication, teamwork, and project presentation skills for future engineering and technology opportunities.'],
  ],
  listTitle: 'Boot Camp Categories',
  listLabel: 'Key Topics',
  message: bootCampMessage,
  items: [
    {
      name: 'Aerospace Boot Camp',
      text: 'A practical introduction to aerospace engineering covering aerodynamics, flight mechanics, and aircraft design through hands-on activities.',
      meta: ['3–5 Days', 'School & College Students', 'Online / Offline'],
      points: ['Aerodynamics', 'Flight Mechanics', 'Aircraft Design', 'Wind Tunnel Testing'],
    },
    {
      name: 'Rocket & Propulsion Boot Camp',
      text: 'Explore rocket science through practical activities — learn propulsion, build model rockets, and understand launch dynamics.',
      meta: ['3–5 Days', 'School & College Students', 'Online / Offline'],
      points: ['Rocket Propulsion', 'Nozzle Design', 'Model Rocket Building', 'Launch Activities'],
    },
    {
      name: 'CubeSat & Satellite Boot Camp',
      text: 'Learn satellite technology through a structured boot camp covering CubeSat subsystems, design, and mission planning.',
      meta: ['3–5 Days', 'College Students & Professionals', 'Online / Offline'],
      points: ['Satellite Systems', 'CubeSat Design', 'Communication', 'Mission Planning'],
    },
    {
      name: 'Drone & UAV Boot Camp',
      text: 'Build and program drones while learning UAV technology, flight dynamics, and autonomous mission planning.',
      meta: ['3–5 Days', 'School & College Students', 'Online / Offline'],
      points: ['Drone Design', 'Flight Dynamics', 'Programming', 'Autonomous Missions'],
    },
    {
      name: 'Space Robotics Boot Camp',
      text: 'Explore space robotics through hands-on rover building, sensor integration, and autonomous navigation challenges.',
      meta: ['3–5 Days', 'School & College Students', 'Online / Offline'],
      points: ['Robotics Fundamentals', 'Rover Design', 'Sensor Integration', 'Autonomous Navigation'],
    },
    {
      name: 'AI for Space Technology Boot Camp',
      text: 'Discover how AI is transforming space technology through practical ML projects applied to space mission scenarios.',
      meta: ['5 Days', 'College Students & Professionals', 'Online / Offline'],
      points: ['AI Fundamentals', 'Space Mission AI', 'Data Analysis', 'ML Projects'],
    },
  ],
  gallery: {
    eyebrow: 'Gallery',
    title: 'Boot Camps in Action',
    text: 'A glimpse of our intensive, hands-on boot camp sessions.',
    items: gallery('boot', [
      ['Team-based modal rocketry boot camp activities'],
      ['Hands-on engineering workshop'],
      ['Aeromodelling boot camp for school students'],
      ['Drones & Cubesat boot camp for school students'],
      ['Aeromodelling boot camp for college students'],
      ['Design & Simulation boot camp'],
    ]),
  },
  cta: {
    title: 'Interested in a Boot Camp?',
    text: 'Reach out to our team to learn more about schedules, fees, and registration.',
    message:
      'Hello Aeroin EduTech, I am interested in your Boot Camps. I would like to know more about the schedule, fees, and registration process.',
    subject: 'Boot Camps',
    img: '/assets/off7.webp',
  },
};

export const IDEATION_WORKSHOPS: OfferingData = {
  slug: 'ideation-workshops',
  eyebrow: 'Ideation Workshops',
  lines: ['Ideation Workshops', 'From Ideas to Innovation'],
  intro:
    'Aeroin EduTech Ideation Workshops help students and institutions transform innovative ideas into structured technical concepts, projects, and potential solutions.',
  chipsTitle: 'Key Areas',
  chips: [
    'Problem Identification',
    'Design Thinking',
    'Innovation & Ideation',
    'Aerospace Applications',
    'Space Technology',
    'Robotics',
    'UAV & Drone Applications',
    'Satellite Applications',
    'Project Concept Development',
    'Prototype Planning',
    'Technical Feasibility',
    'Creative Problem Solving',
  ],
  listTitle: 'Our Workshops',
  listLabel: 'Key Outcomes',
  message: workshopMessage,
  items: [
    {
      name: 'Aerospace Innovation Workshop',
      text: 'A hands-on ideation workshop focused on aerospace problem-solving, from identifying real-world challenges to developing technical concepts and prototype plans.',
      meta: ['1–2 Days', 'College Students & Professionals'],
      points: ['Problem identification', 'Concept development', 'Prototype plan', 'Feasibility analysis'],
    },
    {
      name: 'Space Technology Ideation Workshop',
      text: 'Explore space technology challenges and develop innovative solutions through structured ideation, design thinking, and technical feasibility analysis.',
      meta: ['1–2 Days', 'College Students & Professionals'],
      points: ['Space tech problem framing', 'Solution design', 'Mission concept', 'Technical roadmap'],
    },
    {
      name: 'Robotics & UAV Ideation Workshop',
      text: 'Brainstorm and develop robotics and drone-based solutions for real-world applications through guided ideation and project concept development.',
      meta: ['1–2 Days', 'School & College Students'],
      points: ['Robotics/UAV problem identification', 'Solution concept', 'Prototype plan', 'Application mapping'],
    },
    {
      name: 'Student Innovation & Project Ideation Workshop',
      text: 'Help students transform their ideas into structured technical projects with clear objectives, methodology, and feasibility assessment.',
      meta: ['1–2 Days', 'School & College Students'],
      points: ['Idea structuring', 'Project definition', 'Methodology', 'Feasibility assessment'],
    },
  ],
  gallery: {
    eyebrow: 'Gallery',
    title: 'Workshop Moments',
    text: 'Highlights from our ideation workshops and innovation sessions.',
    items: gallery('ida', [
      ['Ideation workshop at MGR University'],
      ['Guest speaker at Founders x'],
      ['Ideation workshop at Prathyusha'],
      ['Ideation workshop on rocket propulsion'],
      ['Guest speaker at HR NEXUS'],
      ['Ideation workshop in school'],
    ]),
  },
  cta: {
    title: "Have an Idea? Let's Build It.",
    text: 'Reach out to our team to organize or participate in an Ideation Workshop.',
    message:
      'Hello Aeroin EduTech, I am interested in your Ideation Workshops. I would like to know more about the schedule, fees, and registration process.',
    subject: 'Ideation Workshops',
    img: '/assets/off8.webp',
  },
};

export const FACULTY_DEVELOPMENT: OfferingData = {
  slug: 'faculty-development',
  eyebrow: 'Faculty Development Programs',
  lines: [
    'Empowering Educators',
    'With Emerging Aerospace',
    '& Technology Skills',
  ],
  intro:
    'Aeroin EduTech Faculty Development Programs are designed to equip faculty members and educators with practical knowledge of aerospace engineering, space technology, emerging technologies, project-based learning, and modern technical education methodologies.',
  chipsTitle: 'Program Areas',
  chips: [
    'Aerospace Engineering',
    'Space Technology',
    'CubeSat Technology',
    'Rocket Technology',
    'UAV & Drone Technology',
    'Space Robotics',
    'AI & Emerging Technologies',
    'Engineering Design & Simulation',
    'STEM Education',
    'Project-Based Learning',
    'Research Methodology',
    'Innovation & Entrepreneurship',
  ],
  audienceTitle: 'Who Can Participate?',
  audience: [
    'School Teachers',
    'College Faculty',
    'Professors',
    'STEM Educators',
    'Academic Coordinators',
    'Technical Faculty',
  ],
  message: (name: string) => name,
  cta: {
    title: 'Interested in a Faculty Development Program?',
    text: 'Reach out to our team to learn more about available programs, duration, schedule, and fees.',
    message:
      'Hello Aeroin EduTech Team, I am interested in the Faculty Development Program. I would like to know more about the available programs, duration, schedule, and fees.',
    subject: 'Faculty Development Program',
    img: '/assets/off9.webp',
  },
};

export const VALUE_ADDED_PROGRAMS: OfferingData = {
  slug: 'value-added-programs',
  eyebrow: 'Value Added Programs',
  lines: ['Value Added', 'Programs'],
  intro:
    "Specialized short-term technical learning opportunities that complement students' academic education with practical exposure to aerospace, space technology, engineering, simulation, robotics, UAVs, and emerging technologies.",
  chipsTitle: 'Areas We Cover',
  chips: [
    'Aerospace Engineering',
    'Space Technology',
    'CubeSat Technology',
    'Rocket Propulsion',
    'UAV & Drone Technology',
    'Space Robotics',
    'Orbital Mechanics',
    'Aerodynamics',
    'Engineering Design',
    'Simulation',
    'AI Applications',
    'Research Fundamentals',
  ],
  listTitle: 'Programs',
  listLabel: 'Learning Outcomes',
  message: valueAddedMessage,
  items: [
    {
      name: 'Design & Simulation for Aerospace',
      text: 'A value-added program covering core aerospace Design & Simulation concepts with practical exposure.',
      meta: ['Short-term', 'College Students', 'Online / Offline'],
      points: ['Aerospace design', 'Aerodynamics simulation', 'Structural analysis', 'Design awareness'],
    },
    {
      name: 'CubeSat Technology Program',
      text: 'Learn CubeSat subsystems and satellite technology through practical learning modules.',
      meta: ['Short-term', 'College Students', 'Online / Offline'],
      points: ['Satellite subsystems', 'CubeSat design', 'Communication systems', 'Mission awareness'],
    },
    {
      name: 'Rocket Propulsion Program',
      text: 'Understand rocket propulsion fundamentals and nozzle design through structured learning.',
      meta: ['Short-term', 'College Students', 'Online / Offline'],
      points: ['Propulsion fundamentals', 'Nozzle theory', 'Propellant basics', 'Performance analysis'],
    },
    {
      name: 'Drone & UAV Technology Program',
      text: 'Explore UAV technology, drone design, and autonomous programming through practical activities.',
      meta: ['Short-term', 'College Students', 'Online / Offline'],
      points: ['UAV fundamentals', 'Drone design', 'Programming basics', 'Mission planning'],
    },
  ],
  gallery: {
    eyebrow: 'Gallery',
    title: 'Program Highlights',
    text: 'Practical learning moments from our Value Added Programs.',
    items: gallery('vap', [
      ['Value Added Programs at VISTAS'],
      ['Value Added Programs on Drone Technology'],
      ['Value Added Programs at VISTAS'],
      ['Value Added Programs at VISTAS'],
      ['Value Added Programs at VELS Institution'],
      ['Value Added Programs at SVC'],
    ]),
  },
  cta: {
    title: 'Interested in a Value Added Program?',
    text: 'Reach out to our team to learn more about schedules, fees, and registration.',
    message:
      'Hello Aeroin EduTech, I am interested in your Value Added Programs. I would like to know more about the schedule, fees, and registration process.',
    subject: 'Value Added Programs',
    img: '/assets/off10.webp',
  },
};

export const SPACE_LAB: OfferingData = {
  slug: 'space-lab',
  eyebrow: 'Space Lab Setup',
  lines: ['Build Your Own', 'Space Technology', 'Learning Lab'],
  sub: 'Complete Space Lab Solutions for Schools & Colleges',
  intro:
    'Aeroin EduTech provides customized Space Lab setup solutions designed to create practical aerospace and space-technology learning environments for educational institutions.',
  chipsTitle: 'What We Provide',
  chips: [
    'Space Technology Learning Kits',
    'CubeSat Development Kits',
    'Rocketry Kits',
    'UAV & Drone Kits',
    'Robotics Kits',
    'Electronics & Sensor Kits',
    '3D Printing & Prototyping',
    'Ground Station Demonstration Systems',
    'Space Science Equipment',
    'Simulation & Design Tools',
    'Student Project Support',
    'Faculty Training',
    'Curriculum Support',
    'AI & Machine Learning',
    'Engineering Design Workshops',
    'Research & Experimentation Support',
  ],
  listTitle: 'Space Lab Solutions',
  listLabel: 'Includes',
  message: spaceLabMessage,
  items: [
    {
      name: 'Basic Space Lab',
      text: 'An entry-level space technology lab setup with essential kits and learning resources for schools and colleges.',
      points: ['Basic space technology kits', 'Rocketry basics', 'Introduction to satellites', 'Curriculum support'],
    },
    {
      name: 'Advanced Space Lab',
      text: 'An enhanced lab setup with advanced kits, simulation tools, and project support for deeper technical learning.',
      points: ['Advanced CubeSat kits', 'UAV & drone kits', 'Simulation tools', 'Robotics kits', 'Faculty training'],
    },
    {
      name: 'Complete Space Technology Lab',
      text: 'A comprehensive space technology learning lab with full equipment, ground station systems, and end-to-end support.',
      points: ['Full CubeSat development kits', 'Ground station demo systems', '3D printing & prototyping', 'Advanced simulation tools', 'Robotics & electronics kits', 'Faculty training & curriculum support'],
    },
    {
      name: 'Customized Institutional Space Lab',
      text: "A fully customized space lab solution tailored to your institution's specific requirements, budget, and academic goals.",
      points: ['Customized equipment selection', 'Tailored curriculum integration', 'Flexible scope & budget', 'Dedicated training & support', 'Long-term partnership'],
    },
  ],
  gallery: {
    eyebrow: 'Space Lab Gallery',
    title: 'Space Lab Setup Showcase',
    text: 'Explore examples of space lab environments and equipment we help institutions set up.',
    items: gallery('lab', [
      ['Space lab electronics workstations', 'Modern electronics lab with workstations and technical equipment for hands-on space technology learning'],
      ['Space lab with telescopes', 'Classroom equipped with telescopes and scientific instruments for space science exploration'],
      ['Interactive lab environment', 'Interactive laboratory environment for practical aerospace and space technology education'],
      ['High-tech engineering lab', 'High-tech engineering lab with precision equipment for telescope and satellite component development'],
    ]),
  },
  cta: {
    title: 'Enquire for Space Lab Setup',
    text: "Reach out to our team to discuss your institution's requirements. We'll help you choose the right lab package, equipment, and training.",
    message:
      'Hello Aeroin EduTech Team, I am interested in setting up a Space Lab at our institution. I would like to know more about the available packages, equipment, customization options, training, and pricing.',
    subject: 'Enquiry – Space Lab Setup',
    img: '/assets/off11.webp',
    body: `Hello Aeroin EduTech Team,

I am interested in setting up a Space Lab at our institution.

Institution Name:
Contact Person:
City:
School / College:
Approximate Student Strength:
Required Lab Type:
Requirements / Areas of Interest:

Thank you.`,
  },
};
