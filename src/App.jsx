import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Industries from "./pages/Industries";
import Mission from "./pages/Mission";
import Apply from "./pages/Apply.jsx";
import RequestCrews from "./pages/RequestCrews";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/request-crews" element={<RequestCrews />} />
      </Routes>
    </>
  );
}

export default App;
// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import Process from "./components/Process";
// import Features from "./components/Features";
// import Industry from "./components/Industry";
// import FAQ from "./components/FAQ";
// import Footer from "./components/Footer";
// import Industries from "./pages/Industries";
// function App() {
//   return (
//     <>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/industries" element={<Industries />} />
//       </Routes>

//       <section id="home">
//         <Hero />
//       </section>

//       <section id="mission">
//         <Process />
//       </section>

//       <section id="features">
//         <Features />
//       </section>

//       <section id="industries">
//         <Industry />
//       </section>

//       <section id="faq">
//         <FAQ />
//       </section>

//       <Footer />
//     </>
//   );
// }

// export default App;