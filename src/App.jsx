import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Introduction from "./pages/Introduction";
import Contract from "./pages/Contract";
import About from "./pages/About";

import "./styles/default.css";

function App() {
    const location = useLocation();

    useEffect(() => {
        const titles = {
            "/": "ITIS 3135 Home",
            "/introduction": "Introduction",
            "/contract": "ITIS 3135 Contract",
            "/about": "About"
        };

        document.title =
            "Aiden Orr's Anabolic Orangutan | ITIS3135 | " +
            (titles[location.pathname] || "Home");
    }, [location.pathname]);

    return (
        <>
            <Header />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/introduction" element={<Introduction />} />
                <Route path="/contract" element={<Contract />} />
                <Route path="/about" element={<About />} />
            </Routes>

            <Footer />
        </>
    );
}

export default App;