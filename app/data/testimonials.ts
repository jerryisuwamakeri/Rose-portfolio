    export interface Testimonial {
  id: number;
  name: string;
  position: string;
  company: string;
  content: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "John Okonkwo",
    position: "CEO",
    company: "Eyelet Technology Limited",
    content: "Rosemary exceeded our expectations. Her attention to detail and proactive approach to customer support transformed our response times. She is a true asset to any team.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah Johnson",
    position: "Founder",
    company: "Women Thrive by Design",
    content: "Working with Rosemary was a game-changer for our social media presence. She grew our engagement significantly and always brought creative ideas to the table.",
    rating: 5,
  },
  {
    id: 3,
    name: "Michael Adebayo",
    position: "Operations Manager",
    company: "Churchill Hotel and Apartment",
    content: "Rosemary handled customer complaints with professionalism and grace. Her ability to de-escalate situations and find solutions was remarkable.",
    rating: 5,
  },
  {
    id: 4,
    name: "Chioma Nwachukwu",
    position: "Team Lead",
    company: "PalmCredit",
    content: "One of the most dedicated customer support representatives I have ever worked with. Rosemary consistently went above and beyond for our customers.",
    rating: 5,
  },
];