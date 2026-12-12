import ThreeScene from "./components/ThreeScene";
import Homepage from "./pages/Homepage";
import Intro from "./components/Intro";
import About from "./pages/About"
import Illustrations from "./pages/Illustrations";
import { Routes, Route, Link } from "react-router";

function App() {
  return (
  <>
    <div>
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="/three-scene" element={<ThreeScene modelUrl="/model/model.glb" />} />
        <Route path="/about" element={<About />}/>
        <Route path="/illustrations" element={<Illustrations />}/>
      </Routes>
    </div>
  </>
  )
}

export default App;