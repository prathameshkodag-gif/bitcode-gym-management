
import About from "./components/About";
import Features from "./components/Features";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar"
import Programs from "./components/Programs";

function App() {
  return (
    <div>
      <Navbar />
      <Hero/>
      <Features/>
      <About/>
      <Programs/>
    </div>
  );
}

export default App;
