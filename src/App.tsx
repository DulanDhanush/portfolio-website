import { lazy, Suspense, useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import CVPreview from "./sections/CVPreview";
import Contact from "./sections/Contact";

// Load the PDF viewer only when needed.
const CVViewer = lazy(() => import("./sections/CVViewer"));

function App() {
  const [isResumePage, setIsResumePage] = useState(
    () => window.location.hash === "#/resume",
  );

  // Listen for URL hash changes.
  useEffect(() => {
    const handleHashChange = () => {
      setIsResumePage(window.location.hash === "#/resume");
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  if (isResumePage) {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-background text-text-muted">
            Loading CV viewer...
          </div>
        }
      >
        <CVViewer />
      </Suspense>
    );
  }

  return (
    <>
      <Navbar />
      <CommandPalette />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <CVPreview />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
