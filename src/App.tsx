import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectIndex } from './components/ProjectIndex';
import { WhatIDo, Method, Profile, Stack, Experience } from './components/Sections';
import { Contact } from './components/Contact';
import type { Discipline } from './data/projects';

export default function App() {
  // The discipline filter is shared: "What I do" cards set it and jump to the project index.
  const [filter, setFilter] = useState<Discipline | 'all'>('all');
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <ProjectIndex filter={filter} setFilter={setFilter} />
        <WhatIDo onFilter={setFilter} />
        <Method />
        <Profile />
        <Stack />
        <Experience />
        <Contact />
      </main>
    </MotionConfig>
  );
}
