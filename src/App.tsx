import React from 'react';
import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#0ff] font-terminal selection:bg-[#f0f] selection:text-[#0ff] overflow-hidden relative flex flex-col">
      {/* CRT Overlays */}
      <div className="absolute inset-0 bg-static z-50 mix-blend-overlay pointer-events-none"></div>
      <div className="absolute inset-0 scanlines z-40 pointer-events-none"></div>
      
      <header className="w-full p-4 border-b-4 border-[#f0f] bg-black relative z-30">
        <h1 
          className="text-2xl md:text-4xl font-pixel text-center uppercase text-[#0ff] glitch-container w-full"
          data-text="SYS.OP // SNAKE_PROTOCOL"
        >
          SYS.OP // SNAKE_PROTOCOL
        </h1>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 p-4 relative z-30">
        <div className="w-full lg:w-1/3 flex justify-center lg:justify-end order-2 lg:order-1">
          <MusicPlayer />
        </div>
        
        <div className="w-full lg:w-2/3 flex justify-center lg:justify-start order-1 lg:order-2">
          <SnakeGame />
        </div>
      </main>
    </div>
  );
}
