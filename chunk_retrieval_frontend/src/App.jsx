import React, { useState } from "react";
import Home from "./components/Home";
import ChunkExercise from "./components/ChunkExercise";
import Footer from "./components/Footer";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="min-h-screen flex flex-col">
      {/* Main Content */}
      <main className="flex-grow">
        {page === "home" && (
          <Home goToExercise={() => setPage("exercise")} />
        )}

        {page === "exercise" && (
          <ChunkExercise goHome={() => setPage("home")} />
        )}
      </main>

      {/* Footer (appears on ALL pages) */}
      <Footer />
    </div>
  );
}

export default App;
