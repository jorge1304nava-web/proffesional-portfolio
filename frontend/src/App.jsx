import { Routes, Route } from "react-router";

import ProjectDetails from "./components/test2-ProjectDetails";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Goals from "./pages/Goals";
import Contact from "./pages/Contact";
import Test from "./pages/Test";
import Test2 from "./pages/Test2";

function App() {
  return (

   <div className="min-h-screen bg-background text-text-main">

      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/test" element={<Test />} />
          <Route path="/test2" element={<Test2 />} />

          <Route path="/projects/:id" element={<ProjectDetails />} />
        </Routes>
      </main>

      <Footer />

    </div>
  );
}

export default App;