// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";   // 👈 NEW
import Home from "./pages/Home";
import CyberCrimes from "./pages/CyberCrimes";
import SafetyTips from "./pages/SafetyTips";
import CaseStudies from "./pages/CaseStudies";
import Quiz from "./pages/Quiz";
import Contact from "./pages/Contact";
import TopicDetail from "./pages/TopicDetail";
import CaseDetail from "./pages/CaseDetail";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">

        <Routes>

          {/* 🔓 Public Route */}
          <Route path="/" element={<Login />} />

          {/* 🔐 Protected Routes */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <Home />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/topic/:id"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <TopicDetail />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/cybercrimes"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <CyberCrimes />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/tips"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <SafetyTips />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/cases"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <CaseStudies />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/case/:id"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <CaseDetail />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/quiz"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <Quiz />
                </>
              </ProtectedRoute>
            }
          />

          <Route
            path="/contact"
            element={
              <ProtectedRoute>
                <>
                  <Navbar />
                  <Contact />
                </>
              </ProtectedRoute>
            }
          />

        </Routes>
      </div>
    </Router>
  );
}

export default App;