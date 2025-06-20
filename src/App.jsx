import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MusicColorProvider } from './components/ColorContext.jsx';
import Hero from './components/hero.jsx';
import { Canvas } from "@react-three/fiber";
import Earth from './components/earth.jsx';

import StarsCanvas from './components/stars.jsx';
import Love_letter from './components/Love_letter.jsx';
import NavBar from './components/NavBar.jsx';

import Gallery from './components/Gallery.jsx';
import PuzzlePage from './components/About.jsx';
import GlobalAudioPlayer from './components/AudioPlayer.jsx';

const collageImages = [
  "./images/5.jpg",
  "./images/2.jpg",
  "./images/3.jpg",
  "./images/4.jpg",
  "./images/9.jpg",
  "./images/6.jpg",
  "./images/7.jpg",
  "./images/8.jpg",
  "./images/10.jpg",
  "./images/1.jpg",
  "./images/11.jpg",
  "./images/13.jpg"
];

function AppContent() {
  const location = useLocation();
  const [currentIndex, setCurrentIndex] = useState(0);


  const hidePlayer = location.pathname === '/gallery';

  return (
    <>
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <div className="relative w-full h-screen">
                <StarsCanvas />
                <div className="absolute top-0 left-0 h-full w-full md:left-[50%] lg:left-[50%]">
                  <Canvas
                    style={{ background: 'black', width: '100%', height: '100%' }}
                    gl={{
                      antialias: true,
                      alpha: true,
                      powerPreference: 'high-performance',
                      failIfMajorPerformanceCaveat: true,
                      preserveDrawingBuffer: false,
                    }}
                  >
                    <Earth />
                  </Canvas>
                </div>
                <div className="absolute top-0 left-0 w-screen h-screen">
                  <Love_letter />
                </div>
              </div>
            </>
          }
        />
        <Route path="/gallery" element={<Gallery urls={collageImages} text="WE MADE IT" />} />
        <Route path="/future" element={<PuzzlePage />} />
      </Routes>

      <GlobalAudioPlayer
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
        hidden={hidePlayer}
      />
    </>
  );
}

const App = () => (
  <BrowserRouter>
    <MusicColorProvider>
      <main className="bg-black font-blocky overflow-x-hidden no-scrollbar relative">
        <AppContent />
      </main>
    </MusicColorProvider>
  </BrowserRouter>
);

export default App;
