import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import CreatePost from "./components/CreatePost";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* 🔥 Hero Section */}
      <section id="center">
        <div>
        
          <img src={reactLogo} alt="React logo" />
          <img src={viteLogo} alt="Vite logo" />
        </div>

        <h1>Get started</h1>

        <button onClick={() => setCount(count + 1)}>
          Count is {count}
        </button>
      </section>

      {/* 🔥 Posts Table */}
      <CreatePost />
    </>
  );
}

export default App;