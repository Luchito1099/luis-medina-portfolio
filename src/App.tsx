import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { ProjectIndex } from './components/ProjectIndex';
import { Intro, Profile, Method, Stack, Experience } from './components/Sections';
import { Contact } from './components/Contact';
import type { Discipline } from './data/projects';

export default function App() {
  // The discipline filter is shared: "What I do" rows set it and jump to the project index.
  const [filter, setFilter] = useState<Discipline | 'all'>('all');
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Intro />
        <ProjectIndex filter={filter} setFilter={setFilter} />
        <Profile onFilter={setFilter} />
        <Method />
        <Stack />
        <Experience />
        <Contact />
      </main>
    </MotionConfig>
  );
}
