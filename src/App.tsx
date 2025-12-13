import { useState, useEffect, createContext, useContext } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import WebEffect from "./components/WebEffect";
import Home from "./pages/Home";
import Team from "./pages/Team";
import TeamMember from "./pages/TeamMember";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import CommunitySubmit from "./pages/CommunitySubmit";
import Events from "./pages/Events";
import Resources from "./pages/Resources";
import FAQ from "./pages/FAQ";
import Forum from "./pages/Forum";
import ForumThread from "./pages/ForumThread";
import ForumNew from "./pages/ForumNew";
import MemberBlogs from "./pages/MemberBlogs";
import MemberBlogPost from "./pages/MemberBlogPost";
import TechInsights from "./pages/TechInsights";
import TechInsightsArticle from "./pages/TechInsightsArticle";
import OpenSource from "./pages/OpenSource";
import Communities from "./pages/Communities";
import "./App.css";

const DarkModeContext = createContext<{
  darkMode: boolean;
  toggleDarkMode: () => void;
}>({
  darkMode: false,
  toggleDarkMode: () => {},
});

function AppContent() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { darkMode, toggleDarkMode } = useContext(DarkModeContext);

  return (
    <div className="app">
      {isHome && <WebEffect />}
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/team" element={<Team />} />
          <Route path="/team/:id" element={<TeamMember />} />
          <Route path="/blogs" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/blogs/:id" element={<BlogPost />} />
          <Route path="/community/submit" element={<CommunitySubmit />} />
          <Route path="/events" element={<Events />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/forum/thread/:id" element={<ForumThread />} />
          <Route path="/forum/new" element={<ForumNew />} />
          <Route path="/member-blogs" element={<MemberBlogs />} />
          <Route path="/member-blogs/:id" element={<MemberBlogPost />} />
          <Route path="/tech-insights" element={<TechInsights />} />
          <Route path="/tech-insights/article/:id" element={<TechInsightsArticle />} />
          <Route path="/open-source" element={<OpenSource />} />
          <Route path="/communities" element={<Communities />} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="container">
          <p>© 2024 GDGC MLRIT. Built with ❤️ by the community.</p>
          <div className="footer-links">
            <a href="#">Code of Conduct</a>
            <a href="#">Contact</a>
            <a href="#">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev: boolean) => !prev);
  };

  return (
    <DarkModeContext.Provider value={{ darkMode, toggleDarkMode }}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </DarkModeContext.Provider>
  );
}

export default App;
