import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Inicio from "./pages/Inicio";
import Usuarios from "./pages/Usuarios";
import Publicaciones from "./pages/Publicaciones";
import Error404 from "./pages/Error404";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/App.css";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container my-4">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route
            path="/usuarios/:id/publicaciones"
            element={<Publicaciones />}
          />
          <Route path="*" element={<Error404 />} />
        </Routes>
      </main>
    </>
  );
}
