export interface OpenSourceRepo {
  id: string;
  name: string;
  description: string;
  githubUrl: string;
  techStack: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  language: string;
  stars: number;
  contributors: number;
  isClubProject: boolean;
}

export interface GoodFirstIssue {
  id: string;
  repoName: string;
  repoUrl: string;
  title: string;
  issueUrl: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  tags: string[];
  description: string;
}

export const featuredRepos: OpenSourceRepo[] = [
  {
    id: "gdgc-mlrit-website",
    name: "GDGC MLRIT Website",
    description: "The official website for GDGC MLRIT chapter - built with React, TypeScript, and modern web technologies.",
    githubUrl: "https://github.com/gdgc-mlrit/website",
    techStack: ["React", "TypeScript", "Vite", "CSS"],
    difficulty: "Beginner",
    language: "TypeScript",
    stars: 45,
    contributors: 12,
    isClubProject: true,
  },
  {
    id: "ml-study-jam-platform",
    name: "ML Study Jam Platform",
    description: "A platform for organizing and managing ML study jams, with progress tracking and resource sharing.",
    githubUrl: "https://github.com/gdgc-mlrit/ml-study-jam",
    techStack: ["Next.js", "Firebase", "TypeScript"],
    difficulty: "Intermediate",
    language: "TypeScript",
    stars: 32,
    contributors: 8,
    isClubProject: true,
  },
  {
    id: "android-event-app",
    name: "GDGC Events Android App",
    description: "Native Android app for managing GDGC events, notifications, and member engagement.",
    githubUrl: "https://github.com/gdgc-mlrit/android-events",
    techStack: ["Kotlin", "Jetpack Compose", "Firebase"],
    difficulty: "Intermediate",
    language: "Kotlin",
    stars: 28,
    contributors: 6,
    isClubProject: true,
  },
  {
    id: "cloud-resource-tracker",
    name: "Cloud Resource Tracker",
    description: "Track and optimize cloud resource usage across GCP projects with cost analysis and recommendations.",
    githubUrl: "https://github.com/gdgc-mlrit/cloud-tracker",
    techStack: ["Python", "Google Cloud", "FastAPI"],
    difficulty: "Advanced",
    language: "Python",
    stars: 15,
    contributors: 4,
    isClubProject: true,
  },
  {
    id: "tensorflow-tutorials",
    name: "TensorFlow Tutorials Collection",
    description: "Comprehensive collection of TensorFlow tutorials and examples for beginners to advanced learners.",
    githubUrl: "https://github.com/gdgc-mlrit/tensorflow-tutorials",
    techStack: ["Python", "TensorFlow", "Jupyter"],
    difficulty: "Beginner",
    language: "Python",
    stars: 67,
    contributors: 15,
    isClubProject: true,
  },
  {
    id: "web-components-library",
    name: "GDGC Web Components",
    description: "Reusable web components library for building consistent GDGC-branded applications.",
    githubUrl: "https://github.com/gdgc-mlrit/web-components",
    techStack: ["Web Components", "TypeScript", "Lit"],
    difficulty: "Intermediate",
    language: "TypeScript",
    stars: 23,
    contributors: 7,
    isClubProject: true,
  },
];

export const goodFirstIssues: GoodFirstIssue[] = [
  {
    id: "issue-1",
    repoName: "GDGC MLRIT Website",
    repoUrl: "https://github.com/gdgc-mlrit/website",
    title: "Add dark mode toggle animation",
    issueUrl: "https://github.com/gdgc-mlrit/website/issues/42",
    difficulty: "Beginner",
    tags: ["CSS", "UI/UX", "Frontend"],
    description: "Improve the dark mode toggle with a smooth animation transition.",
  },
  {
    id: "issue-2",
    repoName: "ML Study Jam Platform",
    repoUrl: "https://github.com/gdgc-mlrit/ml-study-jam",
    title: "Add unit tests for user authentication",
    issueUrl: "https://github.com/gdgc-mlrit/ml-study-jam/issues/18",
    difficulty: "Beginner",
    tags: ["Testing", "Jest", "Firebase"],
    description: "Write unit tests for the authentication module to improve code coverage.",
  },
  {
    id: "issue-3",
    repoName: "TensorFlow Tutorials",
    repoUrl: "https://github.com/gdgc-mlrit/tensorflow-tutorials",
    title: "Add image classification tutorial",
    issueUrl: "https://github.com/gdgc-mlrit/tensorflow-tutorials/issues/25",
    difficulty: "Intermediate",
    tags: ["Machine Learning", "TensorFlow", "Tutorial"],
    description: "Create a comprehensive tutorial on image classification using TensorFlow.",
  },
  {
    id: "issue-4",
    repoName: "GDGC Web Components",
    repoUrl: "https://github.com/gdgc-mlrit/web-components",
    title: "Implement accessibility improvements",
    issueUrl: "https://github.com/gdgc-mlrit/web-components/issues/11",
    difficulty: "Intermediate",
    tags: ["Accessibility", "A11y", "WCAG"],
    description: "Improve keyboard navigation and screen reader support for all components.",
  },
  {
    id: "issue-5",
    repoName: "Cloud Resource Tracker",
    repoUrl: "https://github.com/gdgc-mlrit/cloud-tracker",
    title: "Add cost prediction feature",
    issueUrl: "https://github.com/gdgc-mlrit/cloud-tracker/issues/7",
    difficulty: "Advanced",
    tags: ["Machine Learning", "GCP", "Cost Optimization"],
    description: "Implement ML-based cost prediction using historical usage data.",
  },
];

export const getRepoById = (id: string): OpenSourceRepo | undefined => {
  return featuredRepos.find((repo) => repo.id === id);
};

export const getReposByDifficulty = (difficulty: "Beginner" | "Intermediate" | "Advanced"): OpenSourceRepo[] => {
  return featuredRepos.filter((repo) => repo.difficulty === difficulty);
};

export const getAllRepos = (): OpenSourceRepo[] => {
  return featuredRepos;
};

export const getIssuesByDifficulty = (difficulty: "Beginner" | "Intermediate" | "Advanced"): GoodFirstIssue[] => {
  return goodFirstIssues.filter((issue) => issue.difficulty === difficulty);
};

export const getAllIssues = (): GoodFirstIssue[] => {
  return goodFirstIssues;
};

