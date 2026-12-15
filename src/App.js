import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import SkipLink from "@/components/layout/SkipLink";
import Contact from "@/components/sections/Contact";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Hobbies from "@/components/sections/Hobbies";
import Intro from "@/components/sections/Intro";
import Skills from "@/components/sections/Skills";
import Work from "@/components/sections/Work";
import { MAIN_CONTENT_ID } from "@/constants";
import "./App.css";

export default function App() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id={MAIN_CONTENT_ID} tabIndex={-1}>
        <Intro />
        <Work />
        <Experience />
        <Skills />
        <Education />
        <Hobbies />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
