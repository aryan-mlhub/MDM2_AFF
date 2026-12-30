import React from 'react';
import NetflixCard from './myComponent/NetflixCard';

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <main className="flex flex-1 items-center justify-center p-6">
        <NetflixCard
          brand="Netflix"
          title="Dark Signal"
          subtitle="Sci-Fi Thriller"
        />
      </main>
    </div>
  );
}

export default App;
