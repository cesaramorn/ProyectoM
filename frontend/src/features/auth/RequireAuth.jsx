import { Navigate, Outlet, useLocation } from "react-router-dom";

import { resolveAccess } from "./access";
import { useAuth } from "./useAuth";

/**
 * Muestra las rutas que contiene solo si hay sesión; si no, lleva al login.
 *
 * Es una comodidad para el usuario: quien protege los datos es Supabase. Guarda la ruta
 * solicitada para volver a ella después de entrar.
 */
function RequireAuth() {
  const access = resolveAccess(useAuth());
  const { pathname, search } = useLocation();

  if (access === "wait") return null;
  if (access === "login") {
    return <Navigate to="/login" replace state={{ from: pathname + search }} />;
  }

  return <Outlet />;
}

export default RequireAuth;
