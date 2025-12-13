export type ForumCategory = "web" | "android" | "cloud" | "ml" | "opensource" | "careers";

export interface ForumThread {
  id: string;
  title: string;
  author: string;
  authorId: string;
  category: ForumCategory;
  tags: string[];
  content: string;
  replies: ForumReply[];
  upvotes: number;
  views: number;
  createdAt: string;
  lastActivity: string;
  isAnswered: boolean;
  answeredReplyId?: string;
}

export interface ForumReply {
  id: string;
  threadId: string;
  author: string;
  authorId: string;
  content: string;
  upvotes: number;
  createdAt: string;
  isSolution?: boolean;
}

export const forumCategories: { id: ForumCategory; name: string; description: string }[] = [
  { id: "web", name: "Web Development", description: "Frontend, backend, and full-stack discussions" },
  { id: "android", name: "Android", description: "Android development and Kotlin" },
  { id: "cloud", name: "Cloud", description: "Google Cloud, Firebase, and cloud services" },
  { id: "ml", name: "Machine Learning", description: "ML, AI, TensorFlow, and data science" },
  { id: "opensource", name: "Open Source", description: "Contributing to open source projects" },
  { id: "careers", name: "Careers", description: "Job opportunities, interviews, and career advice" },
];

export const forumThreads: ForumThread[] = [
  {
    id: "getting-started-react",
    title: "How to get started with React in 2024?",
    author: "Rahul Kumar",
    authorId: "rahul-kumar",
    category: "web",
    tags: ["React", "JavaScript", "Beginner"],
    content: `I'm new to web development and want to learn React. What are the best resources and where should I start?

I've heard about:
- Official React docs
- FreeCodeCamp
- YouTube tutorials

What worked best for you?`,
    replies: [
      {
        id: "reply-1",
        threadId: "getting-started-react",
        author: "Priya Sharma",
        authorId: "priya-sharma",
        content: `Great question! Here's my recommended learning path:

1. **Start with the basics**: Make sure you understand JavaScript fundamentals (ES6+)
2. **Official React docs**: The new React docs are excellent - start with "Learn React"
3. **Build projects**: Start with simple projects like a todo app, then move to more complex ones
4. **Join our study group**: We have a weekly React study jam on Saturdays

The key is consistent practice!`,
        upvotes: 12,
        createdAt: "2024-02-15T10:30:00Z",
      },
    ],
    upvotes: 8,
    views: 45,
    createdAt: "2024-02-15T09:00:00Z",
    lastActivity: "2024-02-15T10:30:00Z",
    isAnswered: true,
    answeredReplyId: "reply-1",
  },
  {
    id: "firebase-authentication",
    title: "Firebase Authentication best practices?",
    author: "Amit Patel",
    authorId: "amit-patel",
    category: "cloud",
    tags: ["Firebase", "Authentication", "Security"],
    content: `I'm building an app with Firebase Auth. What are the best practices for:
- Email/password authentication
- Social logins (Google, GitHub)
- Security rules
- User session management

Any tips from your experience?`,
    replies: [
      {
        id: "reply-2",
        threadId: "firebase-authentication",
        author: "Sneha Reddy",
        authorId: "sneha-reddy",
        content: `Here are some best practices I follow:

1. **Enable email verification** for email/password auth
2. **Use Firebase Security Rules** - never trust client-side validation alone
3. **Implement proper error handling** for auth failures
4. **Store user tokens securely** - use httpOnly cookies or secure storage
5. **Set up proper Firestore rules** based on authenticated users

For social logins, Firebase makes it really easy - just enable the providers in the console.`,
        upvotes: 15,
        createdAt: "2024-02-14T14:20:00Z",
      },
    ],
    upvotes: 5,
    views: 32,
    createdAt: "2024-02-14T13:00:00Z",
    lastActivity: "2024-02-14T14:20:00Z",
    isAnswered: false,
  },
  {
    id: "tensorflow-vs-pytorch",
    title: "TensorFlow vs PyTorch for beginners?",
    author: "Karan Singh",
    authorId: "karan-singh",
    category: "ml",
    tags: ["Machine Learning", "TensorFlow", "PyTorch", "Beginner"],
    content: `I want to start learning deep learning. Should I go with TensorFlow or PyTorch?

I'm a second-year CS student with basic Python knowledge.`,
    replies: [],
    upvotes: 3,
    views: 18,
    createdAt: "2024-02-13T11:00:00Z",
    lastActivity: "2024-02-13T11:00:00Z",
    isAnswered: false,
  },
  {
    id: "first-contribution-opensource",
    title: "How to make my first open source contribution?",
    author: "Anjali Mehta",
    authorId: "anjali-mehta",
    category: "opensource",
    tags: ["Open Source", "GitHub", "Contributing", "Beginner"],
    content: `I want to contribute to open source but don't know where to start. Any guidance?

- How do I find beginner-friendly projects?
- What's the typical workflow?
- How do I communicate with maintainers?`,
    replies: [],
    upvotes: 7,
    views: 28,
    createdAt: "2024-02-12T15:30:00Z",
    lastActivity: "2024-02-12T15:30:00Z",
    isAnswered: false,
  },
];

export const getThreadById = (id: string): ForumThread | undefined => {
  return forumThreads.find((thread) => thread.id === id);
};

export const getThreadsByCategory = (category: ForumCategory): ForumThread[] => {
  return forumThreads.filter((thread) => thread.category === category);
};

export const getAllThreads = (): ForumThread[] => {
  return [...forumThreads].sort((a, b) => 
    new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime()
  );
};

