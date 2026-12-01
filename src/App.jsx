import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

// Context & Routes Protection
import { AuthProvider } from "./context/AuthContext";
import { PrivateRoute } from "./routes/PrivateRoute";

// Pages
import { Home } from "./pages/Home";
import { Services } from "./pages/Services";
import { Grants } from "./pages/Grants";
import { Loans } from "./pages/Loans";
import { Insurance } from "./pages/Insurance";
import { Partnerships } from "./pages/Partnerships";
import { Restaurants } from "./pages/Restaurants";
import { Contact } from "./pages/Contact";
import HomeClients from "./elements/home";
import create from "./elements/create";
import edit from "./elements/edit";
import read from "./elements/read";

// Client Auth Pages
import { Login } from "./pages/auth/Login";
import { Register } from "./pages/auth/Register";
import { Profile } from "./pages/member/Profile";

// Helper component to scroll window to top on route change
function ScrollToTop() {
  // useLocation is used inside Router via Outlet/Route
  // We implement scrolling by listening to popstate via effect on mount
  useEffect(() => {
    const handle = () => window.scrollTo(0, 0);
    window.addEventListener('popstate', handle);
    return () => window.removeEventListener('popstate', handle);
  }, []);
  return null;
}

function MainLayout() {
  return (
    <>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* All pages share the Navbar/Footer via MainLayout */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            
            <Route path="/services" element={<Services />} />
            <Route path="/grants" element={<Grants />} />
            <Route path="/loans" element={<Loans />} />
            <Route path="/insurance" element={<Insurance />} />
            <Route path="/partnerships" element={<Partnerships />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/contact" element={<Contact />} />

            {/* Client Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route 
              path="/espace-adherent/profile" 
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              } 
            />

            <Route path="/clients" element={<HomeClients />} />
            <Route path="/create" element={<create />} />
            <Route path="/edit" element={<edit />} />
            <Route path="/read" element={<read />} />
            
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
