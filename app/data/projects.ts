export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  link: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Customer Support Automation Dashboard",
    category: "Automation",
    description: "Built a comprehensive dashboard to track and manage customer support tickets across multiple channels, reducing response time by 40%.",
    technologies: ["Zendesk API", "React", "Node.js"],
    link: "#",
  },
  {
    id: 2,
    title: "Social Media Campaign for Women Thrive",
    category: "Social Media",
    description: "Managed end-to-end social media campaign that increased engagement by 150% and grew audience by 5,000+ followers in 3 months.",
    technologies: ["Meta Business Suite", "Canva", "Hootsuite"],
    link: "#",
  },
  {
    id: 3,
    title: "Hotel Booking System Optimization",
    category: "CRM",
    description: "Optimized booking system and customer communication workflows, resulting in 30% increase in customer satisfaction scores.",
    technologies: ["CRM Systems", "Excel", "Email Marketing"],
    link: "#",
  },
  {
    id: 4,
    title: "Virtual Assistant Protocol Development",
    category: "Administrative",
    description: "Created standardized virtual assistant protocols and documentation that improved efficiency by 25%.",
    technologies: ["Google Workspace", "Trello", "Notion"],
    link: "#",
  },
  {
    id: 5,
    title: "Content Calendar Automation",
    category: "Content",
    description: "Developed automated content calendar system that streamlined social media posting and reduced manual work by 60%.",
    technologies: ["Buffer", "Canva", "Google Sheets"],
    link: "#",
  },
  {
    id: 6,
    title: "Customer Feedback Analysis System",
    category: "Analytics",
    description: "Implemented feedback collection and analysis system that provided actionable insights for service improvement.",
    technologies: ["Survey Tools", "Excel", "Data Analysis"],
    link: "#",
  },
];

export const categories = ["All", "Automation", "Social Media", "CRM", "Administrative", "Content", "Analytics"];