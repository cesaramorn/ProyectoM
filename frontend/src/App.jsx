import { useEffect } from "react";
import { HashRouter, Routes, Route, useNavigate } from "react-router-dom";
import { AuthProvider } from "./features/auth/AuthContext";
import { useAuth } from "./features/auth/useAuth";

import "./App.css";

import BackgroundClouds from "./components/BackgroundClouds";
import Layout from "./layouts/Principal";

import Dictionary from "./features/dictionary/Dictionary";
import Home from "./features/home/Home";
import Login from "./features/auth/Login";
import Recipes from "./features/recipes/Recipes";
import RequireAuth from "./features/auth/RequireAuth";
import ResetPassword from "./features/auth/ResetPassword";
import Travel from "./features/travel/Travel";

/**
 * Redirige a `/reset-password` cuando se abre el enlace de recuperación del email.
 *
 * Es un componente sin interfaz porque `useNavigate` solo funciona dentro del router.
 */
function AuthEventHandler() {
  const { isRecoverySession } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isRecoverySession) {
      navigate("/reset-password", { replace: true });
    }
  }, [isRecoverySession, navigate]);

  return null;
}

/**
 * Componente raíz: proveedor de sesión, fondo animado y rutas.
 */
function App() {
  return (
    <AuthProvider>
      <div className="app-container">
        <HashRouter>
          <BackgroundClouds />
          <AuthEventHandler />

          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* Private routes */}
            <Route element={<RequireAuth />}>
              <Route element={<Layout />}>
                <Route path="/travel" element={<Travel />} />
                <Route path="/dictionary" element={<Dictionary />} />
                <Route path="/recipes" element={<Recipes />} />
              </Route>
            </Route>

            <Route path="*" element={<Home />} />
          </Routes>
        </HashRouter>
      </div>
    </AuthProvider>
  );
}

export default App;
