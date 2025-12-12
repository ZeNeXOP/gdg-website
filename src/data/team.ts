export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio?: string;
  email?: string;
  linkedin?: string;
  github?: string;
  image?: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "kushwant-kr",
    name: "Kushwant KR",
    role: "Lead Organizer",
    bio: "Passionate about building tech communities and fostering innovation.",
    email: "kushwant@example.com",
    linkedin: "https://linkedin.com/in/kushwant",
    github: "https://github.com/kushwant",
  },
  {
    id: "abhinay",
    name: "Abhinay",
    role: "Technical Lead",
    bio: "Full-stack developer with expertise in modern web technologies.",
    email: "abhinay@example.com",
    linkedin: "https://linkedin.com/in/abhinay",
    github: "https://github.com/abhinay",
  },
  {
    id: "nanda-kishore",
    name: "Nanda Kishore",
    role: "Co Lead",
    bio: "Tech enthusiast focused on mobile development and cloud computing.",
    email: "nanda@example.com",
    linkedin: "https://linkedin.com/in/nanda",
    github: "https://github.com/nanda",
  },
  {
    id: "nishi",
    name: "Nishi",
    role: "Tech Team",
    bio: "UI/UX designer and frontend developer passionate about creating beautiful experiences.",
    email: "nishi@example.com",
    linkedin: "https://linkedin.com/in/nishi",
    github: "https://github.com/nishi",
  },
  {
    id: "hrishikesh-reddy",
    name: "Hrishikesh Reddy",
    role: "Tech Team",
    bio: "Backend developer specializing in scalable systems and APIs.",
    email: "hrishikesh@example.com",
    linkedin: "https://linkedin.com/in/hrishikesh",
    github: "https://github.com/hrishikesh",
  },
  {
    id: "vedansh-sharma",
    name: "Vedansh Sharma",
    role: "Tech Team",
    bio: "Machine learning engineer working on AI/ML projects.",
    email: "vedansh@example.com",
    linkedin: "https://linkedin.com/in/vedansh",
    github: "https://github.com/vedansh",
  },
  {
    id: "suram-sidhartha",
    name: "Suram Sidhartha",
    role: "Tech Team",
    bio: "DevOps engineer passionate about automation and cloud infrastructure.",
    email: "suram@example.com",
    linkedin: "https://linkedin.com/in/suram",
    github: "https://github.com/suram",
  },
  {
    id: "nithin-goli",
    name: "Nithin Goli",
    role: "Tech Team",
    bio: "Mobile app developer with expertise in Flutter and React Native.",
    email: "nithin@example.com",
    linkedin: "https://linkedin.com/in/nithin",
    github: "https://github.com/nithin",
  },
  {
    id: "gondi-moses",
    name: "Gondi Moses",
    role: "Tech Team",
    bio: "Cybersecurity enthusiast and full-stack developer.",
    email: "gondi@example.com",
    linkedin: "https://linkedin.com/in/gondi",
    github: "https://github.com/gondi",
  },
];

export const getTeamMemberById = (id: string): TeamMember | undefined => {
  return teamMembers.find((member) => member.id === id);
};

