import { useState } from 'react';
import BackgroundCanvas from './components/BackgroundCanvas';
import Intro from './components/Intro';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Education from './components/Education';
import Skills from './components/Skills';
import ProblemSolving from './components/ProblemSolving';
import Projects from './components/Projects';
import Contact from './components/Contact';

export default function App() {
  const [revealed, setRevealed] = useState(false);

  return (
    <>
      <BackgroundCanvas />
      <Intro onDone={() => setRevealed(true)} />
      <Nav revealed={revealed} />
      <Hero revealed={revealed} />
      <Education />
      <Skills />
      <ProblemSolving />
      <Projects />
      <Contact />
    </>
  );
}