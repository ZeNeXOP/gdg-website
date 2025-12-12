export interface Event {
  id: string;
  title: string;
  date: string;
  description: string;
  type: "upcoming" | "past";
  location?: string;
  registrationLink?: string;
  slidesLink?: string;
  recordingLink?: string;
  image?: string;
}

export const events: Event[] = [
  {
    id: "android-workshop-2024",
    title: "Android Development Workshop",
    date: "2024-02-15",
    description:
      "Learn the fundamentals of Android app development with hands-on projects. We'll cover UI design, API integration, and publishing your first app.",
    type: "upcoming",
    location: "Main Auditorium",
    registrationLink: "https://forms.google.com/example",
  },
  {
    id: "cloud-computing-2024",
    title: "Cloud Computing Basics",
    date: "2024-02-22",
    description:
      "Introduction to Google Cloud Platform and its core services. Hands-on session with Firebase, Cloud Functions, and more.",
    type: "upcoming",
    location: "Tech Lab 101",
    registrationLink: "https://forms.google.com/example",
  },
  {
    id: "flutter-workshop-2024",
    title: "Flutter Workshop",
    date: "2024-01-20",
    description:
      "Building cross-platform mobile apps with Flutter. Learn state management, API integration, and app deployment.",
    type: "past",
    location: "Main Auditorium",
    slidesLink: "https://docs.google.com/presentation/example",
    recordingLink: "https://youtube.com/watch/example",
  },
  {
    id: "web-bootcamp-2024",
    title: "Web Development Bootcamp",
    date: "2024-01-10",
    description:
      "Modern web development with React and Firebase. Build a full-stack application from scratch.",
    type: "past",
    location: "Tech Lab 101",
    slidesLink: "https://docs.google.com/presentation/example",
    recordingLink: "https://youtube.com/watch/example",
  },
];

export const getEventById = (id: string): Event | undefined => {
  return events.find((event) => event.id === id);
};

export const getUpcomingEvents = (): Event[] => {
  return events.filter((event) => event.type === "upcoming");
};

export const getPastEvents = (): Event[] => {
  return events.filter((event) => event.type === "past");
};

