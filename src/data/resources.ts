export interface Resource {
  id: string;
  title: string;
  description: string;
  type: "course" | "playlist" | "article" | "doc" | "tool" | "community";
  link: string;
  category: "web" | "android" | "cloud" | "ml" | "dsa" | "career";
}

export const resources: Resource[] = [
  // Web Development
  {
    id: "react-official-docs",
    title: "React Official Documentation",
    description: "Comprehensive guide to React from the official docs",
    type: "doc",
    link: "https://react.dev",
    category: "web",
  },
  {
    id: "nextjs-learn",
    title: "Next.js Learn Course",
    description: "Interactive course to learn Next.js step by step",
    type: "course",
    link: "https://nextjs.org/learn",
    category: "web",
  },
  {
    id: "mdn-web-docs",
    title: "MDN Web Docs",
    description: "Complete reference for web technologies",
    type: "doc",
    link: "https://developer.mozilla.org",
    category: "web",
  },
  {
    id: "web-dev-roadmap",
    title: "Web Developer Roadmap",
    description: "Step-by-step guide to becoming a web developer",
    type: "article",
    link: "https://roadmap.sh/frontend",
    category: "web",
  },
  {
    id: "javascript-info",
    title: "JavaScript.info",
    description: "Modern JavaScript tutorial from basics to advanced",
    type: "course",
    link: "https://javascript.info",
    category: "web",
  },
  // Android
  {
    id: "android-developers",
    title: "Android Developers",
    description: "Official Android development documentation and guides",
    type: "doc",
    link: "https://developer.android.com",
    category: "android",
  },
  {
    id: "kotlin-docs",
    title: "Kotlin Documentation",
    description: "Complete Kotlin programming language reference",
    type: "doc",
    link: "https://kotlinlang.org/docs/home.html",
    category: "android",
  },
  {
    id: "android-jetpack",
    title: "Android Jetpack Compose Tutorial",
    description: "Learn modern Android UI development with Compose",
    type: "course",
    link: "https://developer.android.com/jetpack/compose/tutorial",
    category: "android",
  },
  // Cloud / DevOps
  {
    id: "gcp-docs",
    title: "Google Cloud Documentation",
    description: "Complete guide to Google Cloud Platform services",
    type: "doc",
    link: "https://cloud.google.com/docs",
    category: "cloud",
  },
  {
    id: "firebase-docs",
    title: "Firebase Documentation",
    description: "Build and run apps with Firebase backend services",
    type: "doc",
    link: "https://firebase.google.com/docs",
    category: "cloud",
  },
  {
    id: "kubernetes-basics",
    title: "Kubernetes Basics",
    description: "Learn Kubernetes container orchestration",
    type: "course",
    link: "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
    category: "cloud",
  },
  {
    id: "docker-getting-started",
    title: "Docker Getting Started",
    description: "Introduction to containerization with Docker",
    type: "course",
    link: "https://docs.docker.com/get-started/",
    category: "cloud",
  },
  // Machine Learning / AI
  {
    id: "tensorflow-tutorials",
    title: "TensorFlow Tutorials",
    description: "Official TensorFlow tutorials and guides",
    type: "course",
    link: "https://www.tensorflow.org/tutorials",
    category: "ml",
  },
  {
    id: "fast-ai",
    title: "Fast.ai Practical Deep Learning",
    description: "Free practical deep learning course for coders",
    type: "course",
    link: "https://www.fast.ai",
    category: "ml",
  },
  {
    id: "pytorch-tutorials",
    title: "PyTorch Tutorials",
    description: "Learn PyTorch for deep learning",
    type: "course",
    link: "https://pytorch.org/tutorials/",
    category: "ml",
  },
  {
    id: "coursera-ml",
    title: "Machine Learning by Andrew Ng",
    description: "Popular ML course on Coursera",
    type: "course",
    link: "https://www.coursera.org/learn/machine-learning",
    category: "ml",
  },
  // Competitive Programming / DSA
  {
    id: "leetcode",
    title: "LeetCode",
    description: "Practice coding problems and prepare for interviews",
    type: "tool",
    link: "https://leetcode.com",
    category: "dsa",
  },
  {
    id: "codeforces",
    title: "Codeforces",
    description: "Competitive programming platform with contests",
    type: "tool",
    link: "https://codeforces.com",
    category: "dsa",
  },
  {
    id: "geeksforgeeks",
    title: "GeeksforGeeks",
    description: "Data structures and algorithms tutorials",
    type: "article",
    link: "https://www.geeksforgeeks.org",
    category: "dsa",
  },
  {
    id: "cp-algorithms",
    title: "Competitive Programming Algorithms",
    description: "Comprehensive algorithms and data structures reference",
    type: "doc",
    link: "https://cp-algorithms.com",
    category: "dsa",
  },
  // Career / Interviews
  {
    id: "tech-interview-handbook",
    title: "Tech Interview Handbook",
    description: "Complete guide to technical interviews",
    type: "article",
    link: "https://www.techinterviewhandbook.org",
    category: "career",
  },
  {
    id: "system-design-primer",
    title: "System Design Primer",
    description: "Learn how to design scalable systems",
    type: "article",
    link: "https://github.com/donnemartin/system-design-primer",
    category: "career",
  },
  {
    id: "resume-tips",
    title: "Resume Building Guide",
    description: "Tips for creating effective tech resumes",
    type: "article",
    link: "https://www.themuse.com/advice/resume-examples",
    category: "career",
  },
  {
    id: "linkedin-learning",
    title: "LinkedIn Learning",
    description: "Professional development courses",
    type: "course",
    link: "https://www.linkedin.com/learning",
    category: "career",
  },
  // Community Resources
  {
    id: "github",
    title: "GDGC MLRIT GitHub",
    description: "Our organization's code repositories and projects",
    type: "community",
    link: "https://github.com/gdgc-mlrit",
    category: "web",
  },
  {
    id: "discord",
    title: "Discord Community",
    description: "Join our community chat and discussions",
    type: "community",
    link: "https://discord.gg/gdgc-mlrit",
    category: "web",
  },
];

export const getResourcesByCategory = (category: string) => {
  return resources.filter((resource) => resource.category === category);
};

export const getAllResources = () => {
  return resources;
};

export const searchResources = (query: string) => {
  const lowerQuery = query.toLowerCase();
  return resources.filter((resource) =>
    resource.title.toLowerCase().includes(lowerQuery) ||
    resource.description.toLowerCase().includes(lowerQuery) ||
    resource.type.toLowerCase().includes(lowerQuery)
  );
};

export const getResourcesByType = (type: string) => {
  return resources.filter((resource) => resource.type === type);
};
