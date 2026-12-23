import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import CustomCursor from "./components/CustomCursor";
import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import UIDesigns from "./components/UIDesigns";
import ExperienceSection from "./components/Experience";
import Gallery from "./components/Gallery";
import CurrentlyExploring from "./components/CurrentlyExploring";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />

      <main>
        <Hero />
        <div className="divider mx-auto max-w-7xl px-6 md:px-10" />
        <About />
        <div className="divider mx-auto max-w-7xl px-6 md:px-10" />
        <Work />
        <div className="divider mx-auto max-w-7xl px-6 md:px-10" />
        <UIDesigns />
        <div className="divider mx-auto max-w-7xl px-6 md:px-10" />
        <ExperienceSection />
        <div className="divider mx-auto max-w-7xl px-6 md:px-10" />
        <Gallery />
        <div className="divider mx-auto max-w-7xl px-6 md:px-10" />
        <CurrentlyExploring />
        <div className="divider mx-auto max-w-7xl px-6 md:px-10" />
        <Skills />
        <div className="divider mx-auto max-w-7xl px-6 md:px-10" />
        <Contact />
      </main>

      <Footer />
      <Analytics />
    </>
  );
}
