import { Navigate, useLocation } from "react-router-dom";

import { resolveGate } from "./recovery";
import { useAuth } from "./useAuth";

/**
 * Envuelve las rutas para que el enlace de recuperación solo sirva para cambiar la contraseña.
 *
 * Es una barrera de la interfaz: esa sesión es válida para Supabase, que no la distingue.
 *
 * @param {object} props Props del componente.
 * @param {React.ReactNode} props.children Rutas de la aplicación.
 */
function RecoveryGate({ children }) {
  const { loading, recoveryPending } = useAuth();
  const { pathname } = useLocation();
  const gate = resolveGate({ loading, recoveryPending, pathname });

  if (gate === "wait") return null;
  if (gate === "reset") return <Navigate to="/reset-password" replace />;
  if (gate === "invalid-link") {
    return <Navigate to="/forgot-password" replace state={{ invalidLink: true }} />;
  }

  return children;
}

export default RecoveryGate;
