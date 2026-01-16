import React from "react";
import NewsFeed from "./components/NewsFeed";

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1>Infinite Scroll News Feed</h1>
      </header>
      <main>
        <NewsFeed />
      </main>
    </div>
  );
}

export default App;
