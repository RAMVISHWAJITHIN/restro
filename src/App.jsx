import { Outlet } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Outlet /> {/* The routed page will appear here */}
      <Footer />
    </>
  );
}

export default App;
