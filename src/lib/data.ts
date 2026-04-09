export interface Service {
  id: string;
  title: string;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  price: number;
  description: string;
}

export const services: Service[] = [
  {
    id: "drain-cleaning",
    title: "Drain Cleaning & Repair",
    image: "/images/service_drain_1775739212056.png",
    rating: 4.8,
    reviews: 14600,
    category: "Everyday services",
    price: 150,
    description: "Professional drain cleaning service to remove blockages and prevent future plumbing issues in your kitchen and bathroom."
  },
  {
    id: "water-heater",
    title: "Water Heater Service",
    image: "/images/service_heating_1775739232426.png",
    rating: 4.9,
    reviews: 12300,
    category: "Installations",
    price: 350,
    description: "Expert water heater installation, repair, and maintenance to ensure you always have hot water when you need it."
  },
  {
    id: "pipe-leakage",
    title: "Pipe Leak Detection",
    image: "/images/service_pipe_1775739273641.png",
    rating: 4.8,
    reviews: 18400,
    category: "Repairs",
    price: 200,
    description: "Advanced leak detection services to find and fix hidden pipe leaks before they cause major water damage."
  },
  {
    id: "fixture-install",
    title: "Fixture Installation",
    image: "/images/service_installation_1775739291961.png",
    rating: 4.9,
    reviews: 9500,
    category: "Renovation",
    price: 120,
    description: "Upgrade your bathroom or kitchen with our professional fixture installation services, bringing modern aesthetics to your home."
  }
];

export const categories = [
  "Everyday services",
  "Repairs",
  "Installations",
  "Renovation",
  "Emergency"
];

export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  service: string;
  rating: number;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "James Wilson",
    initials: "JW",
    service: "Drain Cleaning",
    rating: 5,
    text: "The plumber arrived on time and fixed the blocked drain in under an hour. Super professional, clean workspace, and the price was exactly what was quoted. Will definitely use Lorem again!"
  },
  {
    id: "2",
    name: "Sarah Thompson",
    initials: "ST",
    service: "Water Heater Installation",
    rating: 5,
    text: "Had my water heater replaced same-day. The technician explained everything clearly, gave me options at different price points, and did an immaculate job. Hot water is back and better than ever."
  },
  {
    id: "3",
    name: "Michael Chen",
    initials: "MC",
    service: "Pipe Leak Detection",
    rating: 5,
    text: "Found a hidden leak in my wall that I'd been chasing for months. The advanced detection equipment saved me from a major renovation. Exceptional service from start to finish!"
  }
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "How quickly can I get a plumber?",
    answer: "For standard services, we typically match you with a vetted professional within 2-4 hours. For emergency situations such as burst pipes or severe leaks, we offer same-day or even within-the-hour dispatch depending on your location."
  },
  {
    question: "Are all plumbers on Lorem vetted and insured?",
    answer: "Yes, every professional on our platform undergoes a thorough background check, license verification, and interview process. All plumbers carry full professional liability insurance and we only approve those with a proven track record."
  },
  {
    question: "What areas does Lorem serve?",
    answer: "We currently operate in over 200 cities across the country, covering both urban and suburban areas. Enter your zip code in the search bar to see professionals available in your specific area."
  },
  {
    question: "Is there a satisfaction guarantee?",
    answer: "Absolutely. Every service booked through Lorem comes with a 30-day satisfaction guarantee. If the work isn't up to standard, we'll send another professional to resolve the issue at no extra cost."
  }
];
