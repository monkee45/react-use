import { BrowserRouter, Routes, Route, Outlet, Link } from "react-router";
import NotFound from "./components/NotFound.jsx";
import Navbar from "./components/Navbar.jsx";
import { Suspense, lazy, use, useMemo } from "react";

import "./App.css";

// Lazy load pages (optional, improves performance)
const LazyHome = lazy(() => import("./components/Home.jsx"));
const LazyUser = lazy(() => import("./components/User.jsx"));

function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet /> {/* Render nested routes here */}
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p>Loading....</p>}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<LazyHome />} />
            <Route path="/user/:username" element={<LazyUser />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
