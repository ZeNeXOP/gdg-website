export interface Subcommunity {
  id: string;
  name: string;
  description: string;
  activities: string[];
  communicationChannels: {
    type: "Discord" | "WhatsApp" | "Telegram" | "Slack";
    url: string;
    description: string;
  }[];
  representativeProjects?: {
    name: string;
    description: string;
    link: string;
  }[];
  resources?: {
    title: string;
    description: string;
    link: string;
  }[];
  icon: string;
  color: string;
}

export const subcommunities: Subcommunity[] = [
  {
    id: "web",
    name: "Web Development",
    description: "Build modern, responsive web applications using React, Next.js, and the latest web technologies. Join us for workshops, hackathons, and collaborative projects.",
    activities: [
      "Weekly coding sessions",
      "Monthly hackathons",
      "Tech talks by industry experts",
      "Project showcases",
      "Study jams on React, Next.js, and modern frameworks",
    ],
    communicationChannels: [
      {
        type: "Discord",
        url: "https://discord.gg/gdgc-web",
        description: "Join our Discord server for daily discussions and help",
      },
      {
        type: "WhatsApp",
        url: "https://chat.whatsapp.com/gdgc-web",
        description: "Quick updates and announcements",
      },
    ],
    representativeProjects: [
      {
        name: "GDGC Website",
        description: "The official GDGC MLRIT website built with React",
        link: "https://github.com/gdgc-mlrit/website",
      },
      {
        name: "Event Management Portal",
        description: "Full-stack event management system",
        link: "https://github.com/gdgc-mlrit/events-portal",
      },
    ],
    resources: [
      {
        title: "Web Development Roadmap",
        description: "Complete learning path for web developers",
        link: "/resources/web-roadmap",
      },
    ],
    icon: "🌐",
    color: "#4285F4",
  },
  {
    id: "android",
    name: "Android Development",
    description: "Master Android development with Kotlin, Jetpack Compose, and modern Android architecture. Build real-world apps and contribute to open source projects.",
    activities: [
      "Android study jams",
      "App development workshops",
      "Google I/O Extended events",
      "Code reviews and pair programming",
      "Play Store publishing guidance",
    ],
    communicationChannels: [
      {
        type: "Discord",
        url: "https://discord.gg/gdgc-android",
        description: "Android development discussions",
      },
      {
        type: "Telegram",
        url: "https://t.me/gdgc-android",
        description: "Quick tips and resource sharing",
      },
    ],
    representativeProjects: [
      {
        name: "GDGC Events App",
        description: "Native Android app for event management",
        link: "https://github.com/gdgc-mlrit/android-events",
      },
    ],
    icon: "📱",
    color: "#34A853",
  },
  {
    id: "cloud",
    name: "Cloud & DevOps",
    description: "Explore Google Cloud Platform, Firebase, Kubernetes, and modern DevOps practices. Learn to deploy, scale, and manage applications in the cloud.",
    activities: [
      "GCP study jams",
      "Cloud architecture workshops",
      "DevOps bootcamps",
      "Hands-on labs and certifications",
      "Infrastructure as Code sessions",
    ],
    communicationChannels: [
      {
        type: "Slack",
        url: "https://gdgc-cloud.slack.com",
        description: "Cloud and DevOps discussions",
      },
    ],
    representativeProjects: [
      {
        name: "Cloud Resource Tracker",
        description: "GCP cost optimization tool",
        link: "https://github.com/gdgc-mlrit/cloud-tracker",
      },
    ],
    icon: "☁️",
    color: "#EA4335",
  },
  {
    id: "ml",
    name: "Machine Learning & AI",
    description: "Dive deep into machine learning, TensorFlow, and AI. Work on real-world projects, participate in Kaggle competitions, and build intelligent applications.",
    activities: [
      "ML study jams",
      "TensorFlow workshops",
      "Kaggle competition teams",
      "Research paper discussions",
      "Model deployment sessions",
    ],
    communicationChannels: [
      {
        type: "Discord",
        url: "https://discord.gg/gdgc-ml",
        description: "ML and AI discussions",
      },
    ],
    representativeProjects: [
      {
        name: "TensorFlow Tutorials",
        description: "Comprehensive ML tutorial collection",
        link: "https://github.com/gdgc-mlrit/tensorflow-tutorials",
      },
      {
        name: "ML Study Jam Platform",
        description: "Platform for organizing ML study sessions",
        link: "https://github.com/gdgc-mlrit/ml-study-jam",
      },
    ],
    icon: "🤖",
    color: "#FBBC04",
  },
  {
    id: "opensource",
    name: "Open Source",
    description: "Contribute to open source projects, learn Git workflows, and make your first contributions. We help you find beginner-friendly issues and guide you through the process.",
    activities: [
      "Open source contribution workshops",
      "Git and GitHub training",
      "First contribution events",
      "Project maintainer talks",
      "Hacktoberfest participation",
    ],
    communicationChannels: [
      {
        type: "Discord",
        url: "https://discord.gg/gdgc-opensource",
        description: "Open source discussions and help",
      },
    ],
    representativeProjects: [
      {
        name: "GDGC Web Components",
        description: "Reusable component library",
        link: "https://github.com/gdgc-mlrit/web-components",
      },
    ],
    icon: "💻",
    color: "#4285F4",
  },
];

export const getSubcommunityById = (id: string): Subcommunity | undefined => {
  return subcommunities.find((community) => community.id === id);
};

export const getAllSubcommunities = (): Subcommunity[] => {
  return subcommunities;
};

