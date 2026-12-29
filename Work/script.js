
import React from "react";
import "./App.css";

// Navbar Component
function Navbar() {
  return (
    <nav>
      <h2>Creva</h2>

      <div>
        <a href="#">Home</a>
        <a href="#">Explore</a>
        <a href="#">Login</a>
      </div>
    </nav>
  );
}

// Video Card Component
function VideoCard(props) {
  return (
    <div className="card">
      <img src={props.image} alt={props.title} />
      <h3>{props.title}</h3>
      <p>{props.creator}</p>
    </div>
  );
}

// Main Component
function App() {
  return (
    <div>
      <Navbar />

      <header>
        <h1>Learn. Create. Explore.</h1>
        <p>Discover knowledge and creativity with Creva.</p>
      </header>

      <section className="videos">

        <VideoCard
          title="Learn Photography"
          creator="By Rahul"
          image="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=500"
        />

        <VideoCard
          title="Learn Programming"
          creator="By Aman"
          image="https://images.unsplash.com/photo-1518770660439-4636190af475?w=500"
        />

        <VideoCard
          title="Learn Music"
          creator="By Priya"
          image="https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=500"
        />

      </section>
    </div>
  );
}

export default App;
