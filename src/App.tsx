import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { Home } from "./pages/Home";
import { HairPatch } from "./pages/HairPatch";
import { HairWig } from "./pages/HairWig";
import { HairTransplant } from "./pages/HairTransplant";
import { Gallery } from "./pages/Gallery";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hair-patch" element={<HairPatch />} />
          <Route path="/hair-wigs" element={<HairWig />} />
          <Route path="/hair-transplant" element={<HairTransplant />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
