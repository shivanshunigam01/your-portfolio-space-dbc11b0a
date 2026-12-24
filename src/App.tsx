import { Route, Routes, useLocation } from "react-router-dom";
import { Effects } from "./components/Effects";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { RouteSeo } from "./components/RouteSeo";
import ScrollToTop from "./components/ScrollToTop";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Experience from "./pages/Experience";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProjectDetail from "./pages/ProjectDetail";
import Projects from "./pages/Projects";
import Services from "./pages/Services";
import Skills from "./pages/Skills";

/** The router and HelmetProvider are supplied by main.tsx (browser) and entry-server.tsx (build). */
const App = () => {
  const location = useLocation();
  return (
  <>
    <ScrollToTop />
    <Effects />
    <RouteSeo />
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:font-semibold focus:text-primary-foreground"
    >
      Skip to main content
    </a>
    <Navbar />
    {/* "default" is the first page loaded, which shows at once. Later pages fade in. */}
    <main id="main-content" key={location.pathname} className={location.key === "default" ? undefined : "page-in"}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/services" element={<Services />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
  </>
  );
};

export default App;
