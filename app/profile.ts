import { ChartNoAxesCombined, ClipboardList, MessagesSquare } from "lucide-react";

export const profile = {
  name: "Ajay Shalot",
  targetRole: "Assistant Executive Officer",
  location: "Ghaziabad, India",
  email: "ajaysholt@gmail.com",
  phone: "+91 88266 82515",
  phoneLink: "+918826682515",
  whatsapp: "https://wa.me/918826682515",
};

export const highlights = [
  { value: "5+", label: "Years in digital marketing" },
  { value: "2.5", label: "Years in real estate sales" },
  { value: "500+", label: "Monthly leads at Design House India" },
];

export const strengths = [
  {
    icon: ClipboardList,
    id: "planning",
    title: "Planning & follow-through",
    image: "/planning-workspace.webp",
    description: "At Design House India, I managed campaigns that generated over 500 leads a month. I followed the numbers across the website and social channels to see where enquiries came from.",
  },
  {
    icon: MessagesSquare,
    id: "communication",
    title: "Stakeholder communication",
    image: "/stakeholder-discussion.webp",
    description: "In real estate sales, I listened to what buyers wanted, qualified property enquiries and kept in touch as their requirements became clearer.",
  },
  {
    icon: ChartNoAxesCombined,
    id: "reporting",
    title: "Reporting & analysis",
    image: "/reporting-workspace.webp",
    description: "At Ginirex, I tracked keyword positions alongside organic traffic. In six months, traffic doubled and more than 15 keywords reached the top ten.",
  },
];

export const experience = [
  {
    title: "Digital Marketing Specialist",
    company: "Design House India Pvt. Ltd.",
    period: "Jul 2023 – Present",
    description: "Managed lead generation campaigns, monitored website and social performance, and reported on growth across channels.",
    outcomes: ["500+ monthly leads", "+120% website traffic", "+80% social engagement"],
  },
  {
    title: "Digital Marketing Executive",
    company: "Big Bite Marketing Services",
    period: "Jul 2022 – Jul 2023",
    description: "Ran lead generation and search campaigns, using traffic and ranking data to guide campaign improvements.",
    outcomes: ["200+ monthly leads", "+150% website traffic", "20+ top-10 keywords"],
  },
  {
    title: "SEO Executive",
    company: "Ginirex Pvt. Ltd.",
    period: "Jun 2021 – Jul 2022",
    description: "Worked on search optimization and tracked keyword rankings and organic traffic over time.",
    outcomes: ["15+ top-10 keywords", "+100% organic traffic in six months"],
  },
  {
    title: "Digital Marketing Intern",
    company: "ARP Softech Pvt. Ltd.",
    period: "Nov 2020 – May 2021",
    description: "Supported SEO and website optimization, contributing to growth in organic traffic.",
    outcomes: ["Contributed to +80% organic traffic"],
  },
  {
    title: "Real Estate Sales",
    company: "Property enquiries & buyer follow-up",
    period: "2.5 years of experience",
    description: "Sourced property leads, qualified buyer requirements and managed follow-ups throughout the sales journey.",
    outcomes: [],
  },
];

export const tools = [
  { title: "Reporting & measurement", items: ["Microsoft Excel", "Google Analytics", "Search Console"] },
  { title: "Research & campaigns", items: ["Ahrefs", "Semrush", "Google Ads", "Meta Ads"] },
  { title: "Content & outreach", items: ["WordPress", "Canva", "Email marketing", "WhatsApp marketing"] },
];
