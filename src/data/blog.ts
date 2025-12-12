export interface BlogPost {
  id: string;
  title: string;
  author: string;
  authorId: string;
  date: string;
  excerpt: string;
  content: string;
  tags?: string[];
  image?: string;
  type: "blog" | "article" | "news" | "community";
  status?: "published" | "pending" | "draft";
}

export const blogPosts: BlogPost[] = [
  {
    id: "getting-started-with-tensorflow",
    title: "Getting Started with TensorFlow",
    author: "Priya Sharma",
    authorId: "priya-sharma",
    date: "2024-01-15",
    excerpt:
      "A comprehensive guide to building your first machine learning model with TensorFlow.",
    content: `
# Getting Started with TensorFlow

TensorFlow is an open-source machine learning framework developed by Google. In this guide, we'll walk you through building your first machine learning model.

## Introduction

Machine learning has revolutionized the way we approach problem-solving. TensorFlow makes it accessible to developers of all levels.

## Setting Up

First, install TensorFlow:

\`\`\`bash
pip install tensorflow
\`\`\`

## Building Your First Model

Let's create a simple neural network for image classification...

## Conclusion

TensorFlow provides powerful tools for machine learning. Start with simple projects and gradually work your way up to more complex models.
    `,
    tags: ["Machine Learning", "TensorFlow", "Python", "AI"],
    type: "article",
    status: "published",
  },
  {
    id: "building-progressive-web-apps",
    title: "Building Progressive Web Apps",
    author: "Amit Patel",
    authorId: "amit-patel",
    date: "2024-01-08",
    excerpt:
      "Learn how to create fast, engaging PWAs that work offline and feel native.",
    content: `
# Building Progressive Web Apps

Progressive Web Apps (PWAs) combine the best of web and mobile apps. They're fast, reliable, and engaging.

## What are PWAs?

PWAs are web applications that use modern web capabilities to provide an app-like experience.

## Key Features

- **Offline Support**: Work without internet connection
- **Installable**: Can be installed on devices
- **Responsive**: Work on all screen sizes
- **Fast**: Load quickly and perform smoothly

## Implementation

We'll use Service Workers to enable offline functionality...

## Best Practices

Follow these guidelines to create excellent PWAs...
    `,
    tags: ["Web Development", "PWA", "JavaScript", "Service Workers"],
    type: "blog",
    status: "published",
  },
  {
    id: "introduction-to-firebase",
    title: "Introduction to Firebase",
    author: "Sneha Reddy",
    authorId: "sneha-reddy",
    date: "2024-01-01",
    excerpt:
      "Getting started with Firebase for backend-as-a-service development.",
    content: `
# Introduction to Firebase

Firebase is Google's platform for building mobile and web applications. It provides backend services without server management.

## What is Firebase?

Firebase offers a suite of tools for app development, including authentication, database, storage, and hosting.

## Core Services

- **Authentication**: User management
- **Firestore**: NoSQL database
- **Storage**: File storage
- **Hosting**: Web hosting
- **Functions**: Serverless functions

## Getting Started

Create a Firebase project and initialize it in your app...

## Common Use Cases

Firebase is perfect for rapid prototyping and production apps...
    `,
    tags: ["Firebase", "Backend", "NoSQL", "Google Cloud"],
    type: "article",
    status: "published",
  },
  {
    id: "gdgc-mlrit-hackathon-2024",
    title: "GDGC MLRIT Hackathon 2024: A Massive Success!",
    author: "GDGC MLRIT Team",
    authorId: "gdgc-mlrit",
    date: "2024-02-01",
    excerpt:
      "Our annual hackathon brought together 200+ students for 36 hours of innovation and coding.",
    content: `
# GDGC MLRIT Hackathon 2024: A Massive Success!

The annual GDGC MLRIT Hackathon concluded with incredible projects and enthusiastic participation from students across the college.

## Highlights

- 200+ participants
- 50+ projects submitted
- 36 hours of coding
- Amazing prizes and mentorship

## Winners

Congratulations to all participants and winners!
    `,
    tags: ["Hackathon", "Event", "MLRIT"],
    type: "news",
    status: "published",
  },
];

export const getBlogPostById = (id: string): BlogPost | undefined => {
  return blogPosts.find((post) => post.id === id);
};

export const getAllBlogPosts = (): BlogPost[] => {
  return blogPosts
    .filter((post) => post.status === "published")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const getBlogPostsByType = (type: "blog" | "article" | "news" | "community"): BlogPost[] => {
  return getAllBlogPosts().filter((post) => post.type === type);
};

export const getCommunityPosts = (): BlogPost[] => {
  return getAllBlogPosts().filter((post) => post.type === "community");
};
