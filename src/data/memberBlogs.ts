export interface MemberBlogPost {
  id: string;
  title: string;
  author: string;
  authorId: string;
  authorRole: string;
  authorYear: string;
  date: string;
  excerpt: string;
  content: string;
  tags: string[];
  readingTime: number; // in minutes
  featured?: boolean;
  views: number;
  likes: number;
}

export const memberBlogPosts: MemberBlogPost[] = [
  {
    id: "my-journey-react",
    title: "My Journey Learning React: From Zero to Building Real Apps",
    author: "Rahul Kumar",
    authorId: "rahul-kumar",
    authorRole: "Web Development Lead",
    authorYear: "3rd Year CSE",
    date: "2024-02-12",
    excerpt: "A personal account of how I learned React, the challenges I faced, and tips for beginners starting their React journey.",
    content: `# My Journey Learning React

Six months ago, I knew nothing about React. Today, I'm building complex applications and leading our web development track. Here's my story.

## The Beginning

I started with basic HTML, CSS, and JavaScript. React seemed intimidating at first - all those concepts like components, props, state, and hooks.

## Key Learning Resources

1. **Official React Docs**: The new React documentation is excellent
2. **Build Projects**: I built a todo app, then a weather app, then a full e-commerce site
3. **Join Communities**: The GDGC community helped me a lot

## Challenges I Faced

- Understanding state management
- Learning hooks (useState, useEffect)
- Component architecture
- Performance optimization

## Tips for Beginners

1. Start with small projects
2. Don't try to learn everything at once
3. Build, break, and rebuild
4. Join study groups
5. Contribute to open source

## Where I Am Now

I'm now comfortable with:
- React hooks
- Context API
- React Router
- State management patterns
- Performance optimization

The journey continues!`,
    tags: ["Web", "React", "Career", "Learning"],
    readingTime: 8,
    featured: true,
    views: 234,
    likes: 45,
  },
  {
    id: "first-android-app",
    title: "Building My First Android App: Lessons Learned",
    author: "Priya Sharma",
    authorId: "priya-sharma",
    authorRole: "Android Developer",
    authorYear: "2nd Year CSE",
    date: "2024-02-08",
    excerpt: "Sharing my experience building and publishing my first Android app on the Play Store, including all the mistakes and learnings.",
    content: `# Building My First Android App

Last month, I published my first Android app on the Play Store. Here's everything I learned.

## The Idea

I wanted to build a simple note-taking app with a clean UI. Nothing fancy, just something functional.

## Development Process

### Week 1-2: Learning Kotlin
I spent the first two weeks learning Kotlin basics. The syntax is clean and intuitive.

### Week 3-4: Android Basics
- Activities and Fragments
- Layouts (XML and Compose)
- Navigation
- Data persistence with Room

### Week 5-6: Building the App
Actually building the app was the fun part. I used Jetpack Compose for the UI.

## Challenges

1. **State Management**: Understanding how to manage app state
2. **Testing**: Writing unit tests was harder than expected
3. **Play Store**: The publishing process took longer than I thought

## Key Takeaways

- Start simple
- Test on real devices
- Get feedback early
- Don't overthink the first version

## Next Steps

I'm now working on adding cloud sync and improving the UI. The learning never stops!`,
    tags: ["Android", "Kotlin", "Mobile", "Learning"],
    readingTime: 6,
    featured: true,
    views: 189,
    likes: 32,
  },
  {
    id: "hackathon-experience",
    title: "My First Hackathon Experience: 36 Hours of Learning",
    author: "Amit Patel",
    authorId: "amit-patel",
    authorRole: "Full Stack Developer",
    authorYear: "3rd Year IT",
    date: "2024-02-05",
    excerpt: "Reflecting on my first hackathon experience - the excitement, the challenges, and everything I learned in 36 hours.",
    content: `# My First Hackathon Experience

I participated in the GDGC MLRIT Hackathon 2024, and it was one of the best learning experiences of my college life.

## Preparation

I teamed up with two friends - one for frontend, one for backend, and me for full-stack integration.

## The Challenge

We decided to build a platform for connecting students with mentors. Ambitious? Yes. But we were excited.

## The 36 Hours

### Day 1 (12 hours)
- Planning and design
- Setting up the tech stack
- Basic UI implementation

### Day 2 (24 hours)
- Backend development
- Integration
- Bug fixing (lots of it!)
- Final presentation prep

## What I Learned

1. **Time Management**: 36 hours goes by fast
2. **Teamwork**: Communication is key
3. **Problem Solving**: Think fast, act faster
4. **Persistence**: Don't give up when things break

## The Result

We didn't win, but we built something we're proud of. More importantly, we learned a lot.

## Advice for First-Timers

- Don't overcomplicate your idea
- Focus on one core feature
- Test early and often
- Have fun!`,
    tags: ["Event Recap", "Hackathon", "Learning", "Career"],
    readingTime: 5,
    featured: false,
    views: 156,
    likes: 28,
  },
  {
    id: "ml-project-tensorflow",
    title: "Building an Image Classifier with TensorFlow: A Step-by-Step Guide",
    author: "Sneha Reddy",
    authorId: "sneha-reddy",
    authorRole: "ML Enthusiast",
    authorYear: "4th Year CSE",
    date: "2024-02-01",
    excerpt: "A detailed walkthrough of building an image classification model using TensorFlow, perfect for beginners in machine learning.",
    content: `# Building an Image Classifier with TensorFlow

In this post, I'll walk you through building your first image classifier using TensorFlow.

## Prerequisites

- Basic Python knowledge
- Understanding of machine learning concepts
- TensorFlow installed

## Dataset

We'll use the CIFAR-10 dataset, which contains 60,000 images across 10 classes.

## Step 1: Data Preprocessing

\`\`\`python
import tensorflow as tf
from tensorflow.keras import datasets

(x_train, y_train), (x_test, y_test) = datasets.cifar10.load_data()
\`\`\`

## Step 2: Building the Model

We'll use a Convolutional Neural Network (CNN) architecture.

## Step 3: Training

Training the model with proper callbacks and monitoring.

## Step 4: Evaluation

Evaluating the model on test data and analyzing results.

## Results

We achieved 75% accuracy, which is decent for a first model.

## Next Steps

- Try different architectures
- Experiment with data augmentation
- Fine-tune hyperparameters

## Resources

- TensorFlow official tutorials
- Our ML study jam materials
- Kaggle competitions`,
    tags: ["ML", "TensorFlow", "Python", "Tutorial"],
    readingTime: 12,
    featured: true,
    views: 312,
    likes: 67,
  },
];

export const getBlogPostById = (id: string): MemberBlogPost | undefined => {
  return memberBlogPosts.find((post) => post.id === id);
};

export const getFeaturedPosts = (): MemberBlogPost[] => {
  return memberBlogPosts.filter((post) => post.featured);
};

export const getAllPosts = (): MemberBlogPost[] => {
  return [...memberBlogPosts].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
};

export const getPostsByTag = (tag: string): MemberBlogPost[] => {
  return memberBlogPosts.filter((post) => 
    post.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
  );
};

export const searchPosts = (query: string): MemberBlogPost[] => {
  const lowerQuery = query.toLowerCase();
  return memberBlogPosts.filter((post) => 
    post.title.toLowerCase().includes(lowerQuery) ||
    post.author.toLowerCase().includes(lowerQuery) ||
    post.excerpt.toLowerCase().includes(lowerQuery) ||
    post.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
};

