import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import GitHubStats from "./components/GitHubStats";
import Resume from "./components/Resume";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Guestbook from "./components/Guestbook";
import Footer from "./components/Footer";
import NotFound from "./components/NotFound";
import CommandPalette from "./components/CommandPalette";
import AudioPlayer from "./components/ui/AudioPlayer";
import GleamyLoader from "./components/ui/GleamyLoader";
import GleamyRail from "./components/ui/GleamyRail";
import MadModeOverlay from "./components/mad/MadModeOverlay";
import MadModeSections from "./components/mad/MadModeSections";
import { useDarkMode } from "./hooks/useDarkMode";
import { ThemeProvider } from "./hooks/useTheme";
import { MadModeProvider } from "./hooks/useMadMode";
import ConsoleEasterEgg from "./components/ui/ConsoleEasterEgg";

// Admin pages
import AdminLogin from "./pages/AdminLogin";
import AdminLayout from "./pages/AdminLayout";
import PersonalInfoEditor from "./pages/admin/PersonalInfoEditor";
import ProjectsManager from "./pages/admin/ProjectsManager";
import SkillsManager from "./pages/admin/SkillsManager";
import ExperiencesManager from "./pages/admin/ExperiencesManager";
import MessagesViewer from "./pages/admin/MessagesViewer";
import Publications from "./components/Publications";
import PublicationsManager from "./pages/admin/PublicationsManager";
import AIChatbot from "./components/AIChatbot";
import VIDManager from "./pages/admin/VIDManager";
import AppsManager from "./pages/admin/AppsManager";

import AppMarketplaceSection from "./components/AppMarketplaceSection";
import StorePage from "./pages/StorePage";

function Portfolio({ isDark, toggle }) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#fafafa] dark:bg-black text-gray-950 dark:text-white transition-colors duration-300 selection:bg-[#ff7e21]/30 selection:text-white">
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#ff7e21] focus:text-black focus:font-semibold"
      >
        Skip to content
      </a>

      <Navbar isDark={isDark} toggleDark={toggle} />
      <GleamyRail />

      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <AppMarketplaceSection />
        <GitHubStats />
        <Publications />
        <Resume />
        <Testimonials />
        <Contact />
        <Guestbook />
        <MadModeSections />
      </main>

      <Footer />
      <AIChatbot />
      <CommandPalette />
      <AudioPlayer />
      <GleamyLoader />
      <MadModeOverlay />
    </div>
  );
}

export default function App() {
  const { isDark, toggle } = useDarkMode();

  return (
    <ThemeProvider>
      <MadModeProvider>
        <ConsoleEasterEgg />
        <Routes>
          {/* Portfolio Main Page */}
          <Route path="/" element={<Portfolio isDark={isDark} toggle={toggle} />} />

          {/* Dedicated Play Store Route */}
          <Route path="/store" element={<StorePage isDark={isDark} toggle={toggle} />} />
          <Route path="/apps" element={<Navigate to="/store" replace />} />

          {/* Admin Login */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Admin Panel (Nested & Protected) */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/personal" replace />} />
            <Route path="personal" element={<PersonalInfoEditor />} />
            <Route path="projects" element={<ProjectsManager />} />
            <Route path="apps" element={<AppsManager />} />
            <Route path="skills" element={<SkillsManager />} />
            <Route path="experiences" element={<ExperiencesManager />} />
            <Route path="messages" element={<MessagesViewer />} />
            <Route path="publications" element={<PublicationsManager />} />
            <Route path="vid" element={<VIDManager />} />
          </Route>

          {/* 404 page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MadModeProvider>
    </ThemeProvider>
  );
}
