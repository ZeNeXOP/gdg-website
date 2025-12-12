export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    id: "what-is-gdg",
    question: "What is Google Developer Groups (GDG)?",
    answer:
      "Google Developer Groups (GDG) are community groups for developers interested in Google technologies. We organize workshops, hackathons, and tech talks to help developers learn and grow together.",
  },
  {
    id: "how-to-join",
    question: "How do I join GDG?",
    answer:
      "You can join our community by attending our events, joining our Discord server, or following us on social media. No application is required - everyone is welcome!",
  },
  {
    id: "coding-required",
    question: "Do I need to know how to code to join?",
    answer:
      "Not at all! We welcome people of all skill levels, from complete beginners to experienced developers. Our events cater to everyone, and we're always happy to help newcomers get started.",
  },
  {
    id: "event-frequency",
    question: "How often do you organize events?",
    answer:
      "We typically organize 2-3 events per month, including workshops, tech talks, and hackathons. Follow us on social media or join our Discord to stay updated on upcoming events.",
  },
  {
    id: "membership-fee",
    question: "Is there a membership fee?",
    answer:
      "No, all our events and resources are completely free! GDG is a community-driven organization, and we believe in making tech education accessible to everyone.",
  },
  {
    id: "collaboration",
    question: "Can my organization collaborate with GDG?",
    answer:
      "Absolutely! We're always open to collaborations with other organizations, companies, and educational institutions. Please reach out to us via email or through our contact form.",
  },
  {
    id: "volunteer",
    question: "How can I volunteer or contribute?",
    answer:
      "We're always looking for passionate volunteers! You can help organize events, create content, manage social media, or contribute to our projects. Contact us to learn more about volunteer opportunities.",
  },
  {
    id: "certificates",
    question: "Do you provide certificates for events?",
    answer:
      "Yes, we provide certificates of participation for most of our workshops and events. Certificates are typically sent via email after the event concludes.",
  },
];

