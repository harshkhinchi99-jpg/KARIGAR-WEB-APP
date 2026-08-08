import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home, KarigarProfile } from "./pages.jsx";
import { Navbar, Footer } from "./components.jsx";

// App.jsx just wires up navigation -- actual page content lives in pages.jsx
// This stays simple on purpose: add a new <Route> here whenever a new page is built.
export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/karigar/:id" element={<KarigarProfile />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
