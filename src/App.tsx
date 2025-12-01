import React from 'react';
import './styles.css';
export default function App(){
  return (
    <div className="container">
      <h1>My Poem</h1>
      <p>This is the poem content.</p>
      <audio controls src="/assets/kinna_sona.mp3"></audio>
      <div className="gallery">
        {[1,2,3,4,5,6].map(n=>(
          <img key={n} src={`/assets/photo${n}.jpg`} />
        ))}
      </div>
    </div>
  );
}
