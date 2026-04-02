import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  {
    id: 1,
    title: "ERR_0x1A",
    artist: "UNKNOWN_ENTITY",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "NULL_POINTER",
    artist: "SYS_ADMIN",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "MEMORY_LEAK",
    artist: "DAEMON",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="bg-black border-4 border-[#0ff] p-6 w-full max-w-md mx-auto relative group">
      {/* Glitch hover effect on container */}
      <div className="absolute inset-0 border-4 border-[#f0f] opacity-0 group-hover:opacity-100 translate-x-2 translate-y-2 pointer-events-none transition-none"></div>
      
      <div className="border-b-2 border-[#f0f] pb-2 mb-6">
        <span className="font-pixel text-[10px] text-[#f0f] uppercase">AUDIO_SUBSYSTEM // ACTIVE</span>
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={skipForward}
      />
      
      <div className="text-left mb-8">
        <p className="text-[#0ff] font-terminal text-2xl uppercase">
          TRACK_ID: <span className="text-[#f0f] glitch-container" data-text={currentTrack.title}>{currentTrack.title}</span>
        </p>
        <p className="text-[#0ff] font-terminal text-xl uppercase mt-2">
          ORIGIN: {currentTrack.artist}
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 mb-8 font-pixel text-xs">
        <button 
          onClick={skipBack}
          className="text-[#0ff] hover:text-[#f0f] hover:bg-[#0ff] px-3 py-2 transition-none border-2 border-transparent hover:border-[#f0f]"
        >
          [ &lt;&lt; ]
        </button>
        
        <button 
          onClick={togglePlay}
          className="text-[#f0f] hover:text-[#0ff] hover:bg-[#f0f] px-6 py-3 border-4 border-[#f0f] hover:border-[#0ff] transition-none"
        >
          {isPlaying ? '[ HALT ]' : '[ EXEC ]'}
        </button>
        
        <button 
          onClick={skipForward}
          className="text-[#0ff] hover:text-[#f0f] hover:bg-[#0ff] px-3 py-2 transition-none border-2 border-transparent hover:border-[#f0f]"
        >
          [ &gt;&gt; ]
        </button>
      </div>

      <div className="flex items-center gap-4 font-terminal text-xl">
        <span className="text-[#f0f]">SIGNAL:</span>
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={isMuted ? 0 : volume}
          onChange={(e) => {
            setVolume(parseFloat(e.target.value));
            if (isMuted) setIsMuted(false);
          }}
          className="w-full h-4 bg-black border-2 border-[#0ff] appearance-none cursor-pointer accent-[#f0f] rounded-none"
        />
      </div>
    </div>
  );
}
