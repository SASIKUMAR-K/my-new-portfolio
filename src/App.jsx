import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import NexusProvider from './context/NexusProvider';
import BootScreen from './components/BootScreen';
import AmbientCanvas from './components/AmbientCanvas';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import TerminalDrawer from './components/TerminalDrawer';
import Home from './pages/Home';
import './App.css';

const About = lazy(() => import('./pages/About'));
const Skills = lazy(() => import('./pages/Skills'));
const Projects = lazy(() => import('./pages/Projects'));
const Education = lazy(() => import('./pages/Education'));
const Achievements = lazy(() => import('./pages/Achievements'));
const Leadership = lazy(() => import('./pages/Leadership'));
const Hobbies = lazy(() => import('./pages/Hobbies'));
const Social = lazy(() => import('./pages/Social'));
const SpeakWithMe = lazy(() => import('./pages/SpeakWithMe'));

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <Suspense fallback={null}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/education" element={<Education />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/hobbies" element={<Hobbies />} />
          <Route path="/social" element={<Social />} />
          <Route path="/speak" element={<SpeakWithMe />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <NexusProvider>
        <BootScreen />
        <AmbientCanvas />
        <Cursor />
        <Navbar />
        <CommandPalette />
        <TerminalDrawer />
        <AnimatedRoutes />
      </NexusProvider>
    </BrowserRouter>
  );
}
