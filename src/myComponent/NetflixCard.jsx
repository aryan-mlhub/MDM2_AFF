import React, { useState } from 'react';
import poster from '../assets/netflix-poster.jpg';

function NetflixCard() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <div className="w-80 bg-zinc-900 rounded-xl p-6 text-center border border-zinc-800">
        <h1 className="text-red-600 font-bold text-lg mb-4">Netflix</h1>

        <img
          src={poster}
          alt="Show Poster"
          className="w-full h-48 object-cover rounded-lg mb-4"
        />

        <h2 className="text-xl font-bold">Dark Signal</h2>
        <p className="text-sm text-zinc-400 mb-6">Sci-Fi Thriller</p>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-full py-2.5 bg-red-600 text-white font-bold rounded-full hover:bg-red-500"
        >
          {isPlaying ? 'Playing...' : 'Play'}
        </button>
        <p className='text-white text-center mt-4 text-lg'>CM25070</p>
      </div>
    </div>

  );
}

export default NetflixCard;
