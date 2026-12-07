import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  web3,
  supabase,
  redis,
  nextjs,
  postgresql,
  nestjs,
  mysql,
  bash,
  azure,
  aws,
  rust,
  laravel,
  fastapi,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full-Stack Developer",
    icon: web,
  },
  {
    title: "Backend Engineer",
    icon: backend,
  },
  {
    title: "DevOps & Cloud",
    icon: mobile,
  },
  {
    title: "Security Engineer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Next.js",
    icon: nextjs,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "PHP / Laravel",
    icon: laravel,
  },
  {
    name: "Python / FastAPI",
    icon: fastapi,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "PostgreSQL",
    icon: postgresql,
  },
  {
    name: "MySQL",
    icon: mysql,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "GitHub Actions",
    icon: git,
  },
  {
    name: "Redis",
    icon: redis,
  },
  {
    name: "Supabase",
    icon: supabase,
  },
];

const experiences = [
  {
    title: "Ex Co-Founder & Software Engineer",
    company_name: "Silfrica",
    icon: starbucks,
    iconBg: "#383E56",
    date: "Nov 2022 - Jul 2025",
    points: [
      "Co-founded and scaled the engineering team, contributing to architecture, infrastructure, and product roadmap, improving team operations by 25%.",
      "Directed product infrastructure across cloud operations, CI/CD workflows, and security practices.",
      "Secured the TEF 2024 grant, gaining recognition for innovation and business impact, raising company awareness by 30%.",
    ],
  },
  {
    title: "Backend Developer",
    company_name: "The Garage",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "Mar 2024 - May 2025",
    points: [
      "Co-Lead the development of a robust space platform backend, boosting user registrations by 35% and bookings by 40%.",
      "Collaborated seamlessly with a proficient frontend engineer in the team.",
      "Cut booking time by 55% and improved customer satisfaction by 25% through optimization.",
      "Technical & Hardware support, which improved customer satisfaction by 18%.",
    ],
  },
  {
    title: "Full-Stack Developer",
    company_name: "Elixir School",
    icon: shopify,
    iconBg: "#383E56",
    date: "Jun 2021 - Jun 2024",
    points: [
      "Digitized fragmented school data into structured systems which improved operations by 60%.",
      "Developed their system which increased students results availability & reach by 50%.",
      "Mitigated cyber attacks by enforcing IP restrictions, strengthening the server's security which improved overall security by 90% and ensured availability to the owners.",
    ],
  },
  {
    title: "Network & Security Engineer (Intern)",
    company_name: "New Horizon",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "Feb 2022 - Aug 2022",
    points: [
      "Designed and managed network communication systems.",
      "Conducted penetration testing to identify vulnerabilities in mobile & web applications.",
    ],
  },
  {
    title: "Senior Software Engineer Team Lead",
    company_name: "Growdex",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "Sep 2025 - Jun 2026",
    points: [
      "Led the product development & helped secured the ECH grant. In-depth study & research of product solution, & goal.",
      "Technical meetings to re-strategize product roadmap. Critical team meetings to refine & adjust product development( & speed).",
      "Built the Multi-ads integration flow, to seamlessly allow users connect multi-social accounts.",
      "Ensure good team development flow with DevOps e.g CI/CD. Handled the Cloud Infrastructure,Azure cloud management",
      "Optimized DB query to improve response time by 20%. Handled critical design flaws with the design team.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Liam's ability to scale infrastructure and secure grants like TEF 2024 demonstrates exceptional technical and business acumen.",
    name: "TEF Review Committee",
    designation: "Grant Committee",
    company: "Tony Elumelu Foundation",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    testimonial:
      "The backend architecture Liam built for our space platform reduced booking time by 55% while handling 40% more bookings.",
    name: "Frontend Lead",
    designation: "Frontend Developer",
    company: "The Garage",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    testimonial:
      "Liam's security expertise saved our school platform - he mitigated cyber attacks and improved security by 90%.",
    name: "School Administrator",
    designation: "Director",
    company: "Elixir School",
    image: "https://randomuser.me/api/portraits/men/3.jpg",
  },
];

const projects = [
  {
    name: "QAT System",
    description:
      "Document summarization and quiz platform that uploads documents, summarizes content, and quizzes users to assess understanding with automated feedback.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "fastapi",
        color: "green-text-gradient",
      },
      {
        name: "openai",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/DioChuks",
  },
  {
    name: "Zicket",
    description:
      "Open-source event ticketing platform using blockchain technology for secure and efficient ticket management with NFT-based tickets.",
    tags: [
      {
        name: "blockchain",
        color: "blue-text-gradient",
      },
      {
        name: "web3",
        color: "green-text-gradient",
      },
      {
        name: "nextjs",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/DioChuks",
  },
  {
    name: "Starkbid",
    description:
      "Open-source blockchain auction and collectible marketplace enabling users to trade NFT artworks and digital assets securely.",
    tags: [
      {
        name: "solidity",
        color: "blue-text-gradient",
      },
      {
        name: "react",
        color: "green-text-gradient",
      },
      {
        name: "web3",
        color: "pink-text-gradient",
      },
    ],
    image: creator,
    source_code_link: "https://github.com/DioChuks",
  },
];

export { services, technologies, experiences, testimonials, projects };
