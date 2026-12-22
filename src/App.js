import { useEffect, useState } from "react";
import styled, { ThemeProvider } from "styled-components";
import { darkTheme, lightTheme } from "./utils/Themes";
import Navbar from "./components/Navbar";
import CommandPalette from "./components/CommandPalette";
import ScrollProgress from "./components/ScrollProgress";
import Hero from "./components/sections/Hero";
import Skills from "./components/sections/Skills";
import Education from "./components/sections/Education";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";
import StarsCanvas from "./components/canvas/Stars";

const THEME_STORAGE_KEY = "portfolio-theme";

const SkipLink = styled.a`
  position: fixed;
  top: -100px;
  left: 16px;
  z-index: 100;
  padding: 10px 16px;
  border-radius: 10px;
  background: ${({ theme }) => theme.primary};
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: top 0.2s ease;

  &:focus {
    top: 16px;
    outline: 3px solid ${({ theme }) => theme.text_primary};
    outline-offset: 2px;
  }
`;

const Body = styled.div`
  background-color: ${({ theme }) => theme.bg};
  width: 100%;
  overflow-x: hidden;
  position: relative;
  transition: background-color 0.25s ease, color 0.25s ease;
`;

const Content = styled.main`
  position: relative;
  z-index: 1;
`;

const Wrapper = styled.div`
  padding-bottom: 100px;
  background: linear-gradient(
      38.73deg,
      rgba(39, 30, 214, 0.15) 0%,
      rgba(32, 102, 201, 0) 50%
    ),
    linear-gradient(
      141.27deg,
      rgba(0, 70, 209, 0) 50%,
      rgba(0, 70, 209, 0.15) 100%
    );
  width: 100%;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 30% 98%, 0 100%);

  @media (max-width: 768px) {
    padding-bottom: 64px;
  }
`;

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Ignore storage errors in restricted contexts.
  }
  return "dark";
}

function App() {
  const [themeMode, setThemeMode] = useState(getInitialTheme);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [projectTagFilter, setProjectTagFilter] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage errors.
    }
  }, [themeMode]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    setThemeMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleOpenProject = (projectId) => {
    setProjectTagFilter(null);
    setSelectedProjectId(projectId);
  };

  const handleFilterProjectsByTag = (tag) => {
    setProjectTagFilter(tag);
    document.getElementById("Projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <ThemeProvider theme={themeMode === "dark" ? darkTheme : lightTheme}>
      <SkipLink href="#main-content">Skip to main content</SkipLink>
      <Navbar
        themeMode={themeMode}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />
      <ScrollProgress />
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        themeMode={themeMode}
        onToggleTheme={toggleTheme}
        onSelectProject={handleOpenProject}
        onSelectSkill={(name, category) =>
          setSelectedSkill({ name, category })
        }
      />
      <Body>
        <StarsCanvas />
        <Content id="main-content" tabIndex={-1}>
          <Hero />
          <Wrapper>
            <Skills
              selectedSkill={selectedSkill}
              onSelectSkill={setSelectedSkill}
              onExploreProjectsByTech={handleFilterProjectsByTag}
            />
          </Wrapper>
          <Projects
            externalProjectId={selectedProjectId}
            tagFilter={projectTagFilter}
            onClearTagFilter={() => setProjectTagFilter(null)}
          />
          <Wrapper>
            <Education />
          </Wrapper>
          <Contact />
        </Content>
        <Footer />
      </Body>
    </ThemeProvider>
  );
}

export default App;
