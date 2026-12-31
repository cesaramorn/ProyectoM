import { HashRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./features/auth/AuthContext";

import "./App.css";

import BackgroundClouds from "./components/BackgroundClouds";
import Layout from "./layouts/Principal";

import Dictionary from "./features/dictionary/Dictionary";
import ForgotPassword from "./features/auth/ForgotPassword";
import Home from "./features/home/Home";
import Login from "./features/auth/Login";
import Recipes from "./features/recipes/Recipes";
import RecoveryGate from "./features/auth/RecoveryGate";
import RequireAuth from "./features/auth/RequireAuth";
import ResetPassword from "./features/auth/ResetPassword";
import Travel from "./features/travel/Travel";

/**
 * Componente raíz: proveedor de sesión, fondo animado y rutas.
 */
function App() {
  return (
    <AuthProvider>
      <div className="app-container">
        <HashRouter>
          <BackgroundClouds />

          <RecoveryGate>
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />

              {/* Private routes */}
              <Route element={<RequireAuth />}>
                <Route element={<Layout />}>
                  <Route path="/travel/:id?" element={<Travel />} />
                  <Route path="/dictionary" element={<Dictionary />} />
                  <Route path="/recipes" element={<Recipes />} />
                </Route>
              </Route>

              <Route path="*" element={<Home />} />
            </Routes>
          </RecoveryGate>
        </HashRouter>
      </div>
    </AuthProvider>
  );
}

export default App;
