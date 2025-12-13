export interface TechArticle {
  id: string;
  title: string;
  author: string;
  authorId: string;
  date: string;
  excerpt: string;
  content: string;
  tags: string[];
  readingTime: number; // in minutes
  featured?: boolean;
}

export interface CuratedNews {
  id: string;
  title: string;
  source: string;
  sourceUrl: string;
  summary: string;
  whyItMatters: string;
  tags: string[];
  date: string;
}

export const techArticles: TechArticle[] = [
  {
    id: "complete-guide-nextjs-14",
    title: "Complete Guide to Next.js 14: Server Components and App Router",
    author: "Rahul Kumar",
    authorId: "rahul-kumar",
    date: "2024-02-10",
    excerpt: "Deep dive into Next.js 14's revolutionary features including Server Components, App Router, and how they change React development.",
    content: `# Complete Guide to Next.js 14

Next.js 14 introduces groundbreaking features that fundamentally change how we build React applications. In this comprehensive guide, we'll explore everything you need to know.

## What's New in Next.js 14

### Server Components
Server Components allow you to build faster applications by moving component logic to the server. This reduces JavaScript bundle size and improves performance.

### App Router
The new App Router provides a more intuitive file-based routing system with better support for layouts, loading states, and error handling.

## Getting Started

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

## Key Concepts

1. **Server vs Client Components**: Understanding when to use each
2. **Data Fetching**: New patterns for fetching data
3. **Caching**: Built-in caching strategies
4. **Streaming**: Progressive page rendering

## Best Practices

- Use Server Components by default
- Only add "use client" when necessary
- Leverage React Suspense for loading states
- Optimize images with next/image

## Conclusion

Next.js 14 represents a significant leap forward in React development. Start experimenting with these features today!`,
    tags: ["Web Development", "Next.js", "React", "Tutorial"],
    readingTime: 12,
    featured: true,
  },
  {
    id: "android-compose-basics",
    title: "Android Jetpack Compose: Building Modern UIs",
    author: "Priya Sharma",
    authorId: "priya-sharma",
    date: "2024-02-05",
    excerpt: "Learn how to build beautiful, declarative UIs with Jetpack Compose - Google's modern toolkit for Android development.",
    content: `# Android Jetpack Compose: Building Modern UIs

Jetpack Compose is Android's modern declarative UI toolkit. It simplifies and accelerates UI development.

## Why Compose?

- **Less Code**: Write less boilerplate
- **Declarative**: Describe what you want, not how
- **Reactive**: UI updates automatically
- **Kotlin-First**: Built for Kotlin

## Basic Concepts

### Composable Functions
\`\`\`kotlin
@Composable
fun Greeting(name: String) {
    Text(text = "Hello, \$name!")
}
\`\`\`

### State Management
Compose uses state to trigger recomposition when data changes.

## Building Your First Screen

Start with simple composables and gradually build complex UIs.`,
    tags: ["Android", "Kotlin", "Jetpack Compose", "Mobile"],
    readingTime: 15,
    featured: true,
  },
  {
    id: "gcp-cost-optimization",
    title: "Google Cloud Platform: Cost Optimization Strategies",
    author: "Amit Patel",
    authorId: "amit-patel",
    date: "2024-01-28",
    excerpt: "Practical strategies to reduce your GCP costs while maintaining performance and reliability.",
    content: `# GCP Cost Optimization Strategies

Managing cloud costs is crucial for any project. Here are proven strategies for Google Cloud Platform.

## Understanding Your Costs

1. **Use Cost Explorer** to identify spending patterns
2. **Set up billing alerts** to avoid surprises
3. **Review resource usage** regularly

## Optimization Techniques

### Compute Engine
- Use preemptible VMs for non-critical workloads
- Right-size your instances
- Use committed use discounts

### Cloud Storage
- Choose the right storage class
- Set up lifecycle policies
- Compress data before storage

### Networking
- Use Cloud CDN for static content
- Optimize data transfer costs

## Best Practices

- Monitor and review costs weekly
- Use labels for cost allocation
- Take advantage of free tier
- Consider committed use contracts for predictable workloads`,
    tags: ["Cloud", "GCP", "DevOps", "Cost Management"],
    readingTime: 10,
    featured: false,
  },
];

export const curatedNews: CuratedNews[] = [
  {
    id: "gemini-ultra-launch",
    title: "Google Launches Gemini Ultra: Most Capable AI Model Yet",
    source: "Google AI Blog",
    sourceUrl: "https://blog.google/technology/ai/google-gemini-ai/",
    summary: "Google has released Gemini Ultra, its most advanced AI model, capable of understanding and generating complex content across text, images, audio, and video.",
    whyItMatters: "This breakthrough is particularly relevant for our ML track members. Understanding multimodal AI systems is becoming essential for modern ML engineers. We'll be hosting a workshop on Gemini API integration next month.",
    tags: ["AI", "Machine Learning", "Google", "News"],
    date: "2024-02-08",
  },
  {
    id: "flutter-3-19",
    title: "Flutter 3.19 Released with Performance Improvements",
    source: "Flutter Blog",
    sourceUrl: "https://medium.com/flutter",
    summary: "Flutter 3.19 brings significant performance improvements, better Material 3 support, and enhanced web capabilities.",
    whyItMatters: "For our mobile development enthusiasts, this update makes Flutter an even more compelling choice for cross-platform development. Consider exploring Flutter for your next project!",
    tags: ["Flutter", "Mobile", "Cross-Platform", "News"],
    date: "2024-02-01",
  },
  {
    id: "chrome-121-features",
    title: "Chrome 121: New Web APIs and Developer Tools",
    source: "Chrome Developers",
    sourceUrl: "https://developer.chrome.com/blog",
    summary: "Chrome 121 introduces new CSS features, improved DevTools, and experimental APIs for web developers.",
    whyItMatters: "Web developers in our community should explore these new capabilities. The new CSS features can significantly improve your development workflow and user experience.",
    tags: ["Web Development", "Chrome", "CSS", "News"],
    date: "2024-01-25",
  },
  {
    id: "kubernetes-1-29",
    title: "Kubernetes 1.29 Released with Enhanced Security",
    source: "Kubernetes Blog",
    sourceUrl: "https://kubernetes.io/blog",
    summary: "Kubernetes 1.29 focuses on security improvements, better resource management, and enhanced observability features.",
    whyItMatters: "For students interested in DevOps and cloud infrastructure, understanding Kubernetes is crucial. This release shows the platform's continued evolution toward enterprise-grade security.",
    tags: ["Kubernetes", "DevOps", "Cloud", "News"],
    date: "2024-01-20",
  },
];

export const getArticleById = (id: string): TechArticle | undefined => {
  return techArticles.find((article) => article.id === id);
};

export const getFeaturedArticles = (): TechArticle[] => {
  return techArticles.filter((article) => article.featured);
};

export const getAllArticles = (): TechArticle[] => {
  return [...techArticles].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
};

export const getNewsById = (id: string): CuratedNews | undefined => {
  return curatedNews.find((news) => news.id === id);
};

export const getAllNews = (): CuratedNews[] => {
  return [...curatedNews].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
};

