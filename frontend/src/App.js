import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Banking from "./components/Banking";
import Healthcare from "./components/Healthcare";
import Government from "./components/Government";
import Chat from "./components/Chat";
import Navigation from "./components/Navigation";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/banking" element={<Banking />} />
          <Route path="/healthcare" element={<Healthcare />} />
          <Route path="/government" element={<Government />} />
          <Route path="/chat" element={<Chat />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;