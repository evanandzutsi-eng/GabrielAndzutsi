import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { ResearchInterests } from "./components/ResearchInterests";
import { Publications } from "./components/Publications";
import { BookSection } from "./components/BookSection";
import { Teaching } from "./components/Teaching";
import { Education } from "./components/Education";
import { LearningHub } from "./components/LearningHub";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { StructuredData } from "./components/StructuredData";

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <ResearchInterests />
        <Publications />
        <BookSection />
        <Teaching />
        <Education />
        <LearningHub />
        <Contact />
      </main>
      <Footer />
      <StructuredData />
    </>
  );
}
