import React from 'react';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import Hero from './components/sections/ Hero';
import About from './components/sections/About';
import Mission from './components/sections/Mission';
import Achievements from './components/sections/Achievements';
import VisionGoals from './components/sections/ VisionGoals';
import  Services from './components/sections/ Services';
import ColorPalette from './components/ui/ColorPalette';
import ScrollToTop from './components/ui/ScrollToTop';
import Features from './components/sections/ Features';
import Contact from './components/sections/Contact';
import Foteer from './components/Foteer';


  




function AppContent() {
  const { currentTheme } = useTheme();

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${currentTheme.primary} ${currentTheme.text} transition-colors duration-500 font-arabic`}
    >
      <Hero /> 
      <About />
      <Mission />
      <Achievements />
      <VisionGoals />
    
      <Services />
      <Features />
      <Contact />
      <Foteer />
      <ColorPalette />
      <ScrollToTop />
     
     

     
    </div>
  );
}


function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
