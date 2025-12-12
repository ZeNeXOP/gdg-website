# GDGC MLRIT Website

A modern, responsive website for the Google Developer Groups Chapter at MLRIT (MLR Institute of Technology). Built with React, TypeScript, and Vite, featuring an edgy design with Google's signature color palette.

![GDGC MLRIT](https://img.shields.io/badge/GDGC-MLRIT-blue?style=for-the-badge&logo=google)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.2.5-646CFF?style=for-the-badge&logo=vite)

## 🌟 Features

### 🎨 Design Highlights
- **Edgy Google-Inspired Design**: Bold use of Google's signature colors (Blue, Green, Yellow, Red)
- **Animated Hashtag Separators**: Scrolling banner with gradient backgrounds
- **Interactive Web Effect**: Canvas-based network visualization that follows mouse movement
- **Dark/Light Mode**: Toggle between themes with persistent storage
- **Smooth Animations**: Roll-out animations, hover effects, and transitions
- **Responsive Design**: Mobile-first approach, works on all devices

### 📱 Core Pages

#### 🏠 Home Page
- **Hero Section**: Eye-catching hero with animated gradient backgrounds
- **Mission Statement**: Community goals and values
- **Statistics Dashboard**: Animated stat cards (Members, Events, Projects)
- **Upcoming Events Preview**: Latest events with quick access
- **Team Preview**: Featured team members
- **Blogs & Articles Preview**: Latest community content
- **Animated Hashtag Separators**: Visual breaks between sections
- **Sponsors & Partners**: Showcase of sponsors with categories
- **Social Media Links**: Connect on Instagram, Twitter, LinkedIn, Facebook

#### 👥 Team Page
- **List View**: Clean, scrollable list of all team members
- **Filtering**: Filter by Leadership, Tech Team, or view all
- **Sidebar Navigation**: Easy section switching
- **Individual Member Pages**: Detailed profiles with contact information
- **Hover Effects**: Interactive cards with smooth animations

#### 📝 Blogs & Articles
- **Content Types**: Blogs, Articles, News, and Community posts
- **Color-Coded Badges**: Visual distinction by content type
- **Filtering System**: Filter by type (All, Blogs, Articles, News, Community)
- **Sidebar Navigation**: Quick section access
- **Individual Post Pages**: Full blog post view with markdown support
- **Tags System**: Categorize content with tags

#### ✍️ Community Submission
- **Write for GDGC MLRIT**: Students can submit their own content
- **Content Types**: Blog posts, Technical Articles, or Tech News
- **Form Validation**: Comprehensive form with required fields
- **Success Feedback**: Visual confirmation after submission
- **Markdown Support**: Write content in markdown format

#### 📅 Events Page
- **Upcoming Events**: Future workshops and sessions
- **Past Events**: Archive of completed events
- **Event Details**: Date, location, description
- **Resources Links**: Slides and recordings for past events
- **Registration Links**: Direct links for upcoming events
- **Sidebar Navigation**: Switch between upcoming and past events

#### 📚 Resources Page
- **Categorized Resources**: Community, Learning, Tools
- **Quick Access**: GitHub, Discord, Slides, Recordings, Documentation, Newsletter
- **Icon-Based Cards**: Visual resource identification
- **External Links**: Direct access to all resources

#### ❓ FAQ Page
- **Accordion Design**: Expandable questions and answers
- **Common Questions**: Pre-populated with relevant FAQs
- **Smooth Animations**: Expand/collapse transitions
- **Easy Navigation**: Quick access to information

### 🎯 Key Features

#### 🔄 Routing System
- **React Router**: Full client-side routing
- **Dynamic Routes**: Team member pages, blog posts
- **Active Navigation**: Highlighted current page
- **Smooth Transitions**: Page change animations

#### 🎨 Theme System
- **Dark/Light Mode**: Toggle with localStorage persistence
- **Google Color Palette**: Consistent use of brand colors
- **CSS Variables**: Easy theme customization
- **Smooth Transitions**: Theme switching animations

#### 📊 Data Management
- **Scalable Structure**: Modular data files
- **TypeScript Interfaces**: Type-safe data structures
- **Easy Updates**: Simple array-based data management
- **Helper Functions**: Utility functions for data filtering

#### 🎭 Animations
- **Roll-Out Animations**: Section titles animate from left
- **Fade-In Effects**: Content appears smoothly
- **Hover Interactions**: Cards lift and transform
- **Gradient Animations**: Dynamic color shifts
- **Scroll Effects**: Parallax-like animations

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gdg-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
gdg-website/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable components
│   │   ├── HashtagSeparator.tsx
│   │   ├── Navbar.tsx
│   │   ├── SidebarNav.tsx
│   │   ├── SocialLinks.tsx
│   │   ├── Sponsors.tsx
│   │   └── WebEffect.tsx
│   ├── data/               # Data files (easily editable)
│   │   ├── blog.ts         # Blog posts, articles, news
│   │   ├── events.ts        # Events data
│   │   ├── faq.ts          # FAQ questions
│   │   ├── resources.ts    # Resource links
│   │   ├── social.ts        # Social media links
│   │   ├── sponsors.ts     # Sponsors and partners
│   │   └── team.ts         # Team members
│   ├── pages/              # Page components
│   │   ├── Blog.tsx
│   │   ├── BlogPost.tsx
│   │   ├── CommunitySubmit.tsx
│   │   ├── Events.tsx
│   │   ├── FAQ.tsx
│   │   ├── Home.tsx
│   │   ├── Resources.tsx
│   │   ├── Team.tsx
│   │   └── TeamMember.tsx
│   ├── App.tsx             # Main app component
│   ├── App.css             # Global styles
│   ├── main.tsx            # Entry point
│   └── index.css           # Base styles
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🎨 Customization Guide

### Adding Team Members

Edit `src/data/team.ts`:

```typescript
export const teamMembers: TeamMember[] = [
  {
    id: "unique-id",
    name: "Member Name",
    role: "Role Title",
    bio: "Short bio",
    email: "email@example.com",
    linkedin: "https://linkedin.com/in/...",
    github: "https://github.com/...",
  },
  // Add more members...
];
```

### Adding Blog Posts

Edit `src/data/blog.ts`:

```typescript
export const blogPosts: BlogPost[] = [
  {
    id: "post-slug",
    title: "Post Title",
    author: "Author Name",
    authorId: "author-id",
    date: "2024-01-15",
    excerpt: "Short description",
    content: "Full markdown content...",
    tags: ["Tag1", "Tag2"],
    type: "blog" | "article" | "news" | "community",
    status: "published",
  },
  // Add more posts...
];
```

### Adding Events

Edit `src/data/events.ts`:

```typescript
export const events: Event[] = [
  {
    id: "event-slug",
    title: "Event Title",
    date: "2024-02-15",
    description: "Event description",
    type: "upcoming" | "past",
    location: "Venue",
    registrationLink: "https://...",
    slidesLink: "https://...",
    recordingLink: "https://...",
  },
  // Add more events...
];
```

### Updating Social Media Links

Edit `src/data/social.ts`:

```typescript
export const socialLinks: SocialLink[] = [
  {
    name: "yourhandle",
    icon: "📷",
    url: "https://instagram.com/...",
    color: "var(--google-red)",
  },
  // Add more links...
];
```

### Adding Sponsors

Edit `src/data/sponsors.ts`:

```typescript
export const sponsors: Sponsor[] = [
  {
    id: "sponsor-1",
    name: "Sponsor Name",
    category: "gold" | "silver" | "bronze" | "partner" | "media",
    url: "https://...",
  },
  // Add more sponsors...
];
```

### Customizing Colors

Edit `src/App.css` to modify the color palette:

```css
:root[data-theme="light"] {
  --google-blue: #4285F4;
  --google-red: #EA4335;
  --google-yellow: #FBBC04;
  --google-green: #34A853;
  /* ... */
}
```

### Updating Hashtag Separators

Edit `src/pages/Home.tsx`:

```tsx
<HashtagSeparator tags={["Your", "Custom", "Tags", "Here"]} />
```

## 🛠️ Tech Stack

- **React 19.2.0**: UI library
- **TypeScript 5.9.3**: Type safety
- **Vite 7.2.5**: Build tool and dev server
- **React Router DOM**: Client-side routing
- **CSS3**: Styling with custom properties
- **Canvas API**: Interactive web effects

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 Key Components

### HashtagSeparator
Animated scrolling banner with gradient background. Used as visual separators between major sections.

### WebEffect
Interactive canvas-based network visualization that responds to mouse movement. Only displayed on the home page.

### Navbar
Sticky navigation bar with active page highlighting and theme toggle.

### SidebarNav
Sidebar navigation for pages with multiple sections (Team, Blog, Events). Updates based on current section.

### SocialLinks
Social media integration component with hover animations and color-coded icons.

### Sponsors
Sponsor showcase with category-based styling (Gold, Silver, Partners, Media).

## 🌐 Deployment

### Vercel
1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Netlify
1. Build command: `npm run build`
2. Publish directory: `dist`
3. Deploy

### GitHub Pages
1. Build the project: `npm run build`
2. Deploy `dist` folder to GitHub Pages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Content Guidelines

### Blog Posts
- Use clear, engaging titles
- Include relevant tags
- Write comprehensive content
- Add excerpts for previews

### Events
- Provide accurate dates and locations
- Include registration links for upcoming events
- Add slides and recordings for past events

### Team Members
- Include professional bios
- Add social media links
- Keep information up to date

## 🎨 Design Philosophy

The website follows Google's Material Design principles with an edgy twist:
- **Bold Colors**: Prominent use of Google's signature palette
- **Smooth Animations**: Every interaction feels fluid
- **Visual Hierarchy**: Clear information structure
- **Accessibility**: Works for all users
- **Performance**: Fast loading and smooth interactions

## 📞 Support

For questions or support:
- Email: [Your Email]
- Discord: [Your Discord Link]
- GitHub Issues: [Repository Issues]

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Inspired by [GDG Cloud Kolkata CCD 2025](https://ccd2025.gdgcloudkol.org/)
- Google Developer Groups community
- MLRIT for hosting the chapter

---

**Built with ❤️ by the GDGC MLRIT community**

